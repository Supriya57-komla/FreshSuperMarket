package com.tap.controller;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.ServletException;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import com.tap.dao.MenuDAO;
import com.tap.dao.OrderItemDAO;
import com.tap.dao.OrdersDAO;
import com.tap.dao.RestaurantDAO;
import com.tap.daoimpl.MenuDAOImpl;
import com.tap.daoimpl.OrderItemDAOImpl;
import com.tap.daoimpl.OrdersDAOImpl;
import com.tap.daoimpl.RestaurantDAOImpl;
import com.tap.model.Menu;
import com.tap.model.OrderItem;
import com.tap.model.Orders;
import com.tap.model.Restaurant;
import com.tap.model.User;

public class OrderHistoryServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private OrdersDAO ordersDAO;
    private OrderItemDAO orderItemDAO;
    private RestaurantDAO restaurantDAO;
    private MenuDAO menuDAO;

    @Override
    public void init() throws ServletException {
        ordersDAO = new OrdersDAOImpl();
        orderItemDAO = new OrderItemDAOImpl();
        restaurantDAO = new RestaurantDAOImpl();
        menuDAO = new MenuDAOImpl();
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("user") == null) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\":\"Unauthorized. Please log in.\"}");
            return;
        }

        User user = (User) session.getAttribute("user");
        List<Orders> userOrders = ordersDAO.getOrdersByUser(user.getUserId());

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        StringBuilder sb = new StringBuilder();
        sb.append("[");

        for (int i = 0; i < userOrders.size(); i++) {
            Orders order = userOrders.get(i);
            Restaurant restaurant = restaurantDAO.getRestaurant(order.getRestaurantId());
            String restaurantName = (restaurant != null) ? restaurant.getName() : "Tap Foods Partner";

            sb.append("{");
            sb.append("\"orderId\":").append(order.getOrderId()).append(",");
            sb.append("\"restaurantName\":\"").append(escapeJson(restaurantName)).append("\",");
            sb.append("\"orderDate\":\"").append(order.getOrderDate() != null ? order.getOrderDate().toString() : "").append("\",");
            sb.append("\"totalAmount\":").append(order.getTotalAmount()).append(",");
            sb.append("\"status\":\"").append(escapeJson(order.getStatus())).append("\",");
            sb.append("\"paymentMode\":\"").append(escapeJson(order.getPaymentMode())).append("\",");
            sb.append("\"items\":[");

            List<OrderItem> items = orderItemDAO.getOrderItemsByOrder(order.getOrderId());
            for (int j = 0; j < items.size(); j++) {
                OrderItem item = items.get(j);
                Menu menu = menuDAO.getMenu(item.getMenuId());
                String itemName = (menu != null) ? menu.getItemName() : "Food Item";

                sb.append("{");
                sb.append("\"menuId\":").append(item.getMenuId()).append(",");
                sb.append("\"itemName\":\"").append(escapeJson(itemName)).append("\",");
                sb.append("\"quantity\":").append(item.getQuantity()).append(",");
                sb.append("\"itemTotal\":").append(item.getItemTotal());
                sb.append("}");

                if (j < items.size() - 1) {
                    sb.append(",");
                }
            }

            sb.append("]");
            sb.append("}");

            if (i < userOrders.size() - 1) {
                sb.append(",");
            }
        }

        sb.append("]");
        out.write(sb.toString());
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
