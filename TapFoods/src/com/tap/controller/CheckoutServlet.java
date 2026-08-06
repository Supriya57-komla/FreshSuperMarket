package com.tap.controller;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.ServletException;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import com.tap.dao.CartItemDAO;
import com.tap.dao.MenuDAO;
import com.tap.dao.OrderItemDAO;
import com.tap.dao.OrdersDAO;
import com.tap.daoimpl.CartItemDAOImpl;
import com.tap.daoimpl.MenuDAOImpl;
import com.tap.daoimpl.OrderItemDAOImpl;
import com.tap.daoimpl.OrdersDAOImpl;
import com.tap.model.CartItem;
import com.tap.model.Menu;
import com.tap.model.OrderItem;
import com.tap.model.Orders;
import com.tap.model.User;

public class CheckoutServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private CartItemDAO cartItemDAO;
    private MenuDAO menuDAO;
    private OrdersDAO ordersDAO;
    private OrderItemDAO orderItemDAO;

    @Override
    public void init() throws ServletException {
        cartItemDAO = new CartItemDAOImpl();
        menuDAO = new MenuDAOImpl();
        ordersDAO = new OrdersDAOImpl();
        orderItemDAO = new OrderItemDAOImpl();
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.sendRedirect("checkout.html");
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("user") == null) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\":\"Unauthorized. Please log in.\"}");
            return;
        }

        User user = (User) session.getAttribute("user");
        String paymentMode = request.getParameter("paymentMode");
        String deliveryAddress = request.getParameter("deliveryAddress");

        if (paymentMode == null || paymentMode.trim().isEmpty()) {
            paymentMode = "UPI";
        }
        if (deliveryAddress != null && !deliveryAddress.trim().isEmpty()) {
            user.setAddress(deliveryAddress.trim());
        }

        List<CartItem> cartItems = cartItemDAO.getCartItemsByUser(user.getUserId());

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        if (cartItems.isEmpty()) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.write("{\"status\":\"error\",\"message\":\"Your cart is empty.\"}");
            out.flush();
            return;
        }

        try {
            double totalAmount = 0.0;
            int restaurantId = 1;

            for (CartItem ci : cartItems) {
                Menu m = menuDAO.getMenu(ci.getMenuId());
                if (m != null) {
                    totalAmount += m.getPrice() * ci.getQuantity();
                    restaurantId = m.getRestaurantId();
                }
            }

            // Create Order record
            Orders newOrder = new Orders(user.getUserId(), restaurantId, totalAmount, "Confirmed", paymentMode);
            ordersDAO.addOrder(newOrder);

            // Create Order Items records
            for (CartItem ci : cartItems) {
                Menu m = menuDAO.getMenu(ci.getMenuId());
                if (m != null) {
                    double itemTotal = m.getPrice() * ci.getQuantity();
                    OrderItem orderItem = new OrderItem(newOrder.getOrderId(), ci.getMenuId(), ci.getQuantity(), itemTotal);
                    orderItemDAO.addOrderItem(orderItem);
                }
            }

            // Clear User Cart
            cartItemDAO.deleteCartItemsByUser(user.getUserId());

            // Return JSON response
            out.write("{\"status\":\"success\",\"orderId\":" + newOrder.getOrderId() +
                      ",\"totalAmount\":" + totalAmount +
                      ",\"paymentMode\":\"" + escapeJson(paymentMode) + "\"" +
                      ",\"message\":\"Order placed successfully!\"}");

        } catch (Exception e) {
            e.printStackTrace();
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.write("{\"status\":\"error\",\"message\":\"Failed to process order: " + escapeJson(e.getMessage()) + "\"}");
        }
        out.flush();
    }

    private String escapeJson(String str) {
        if (str == null) return "";
        return str.replace("\\", "\\\\")
                  .replace("\"", "\\\"")
                  .replace("\b", "\\b")
                  .replace("\f", "\\f")
                  .replace("\n", "\\n")
                  .replace("\r", "\\r")
                  .replace("\t", "\\t");
    }
}
