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
import com.tap.dao.RestaurantDAO;
import com.tap.daoimpl.CartItemDAOImpl;
import com.tap.daoimpl.MenuDAOImpl;
import com.tap.daoimpl.RestaurantDAOImpl;
import com.tap.model.CartItem;
import com.tap.model.Menu;
import com.tap.model.Restaurant;
import com.tap.model.User;

public class CartServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private CartItemDAO cartItemDAO;
    private MenuDAO menuDAO;
    private RestaurantDAO restaurantDAO;

    @Override
    public void init() throws ServletException {
        cartItemDAO = new CartItemDAOImpl();
        menuDAO = new MenuDAOImpl();
        restaurantDAO = new RestaurantDAOImpl();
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
        List<CartItem> cartItems = cartItemDAO.getCartItemsByUser(user.getUserId());

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        StringBuilder sb = new StringBuilder();
        sb.append("{");
        sb.append("\"items\":[");

        double grandTotal = 0.0;
        int totalQuantity = 0;

        for (int i = 0; i < cartItems.size(); i++) {
            CartItem item = cartItems.get(i);
            Menu menu = menuDAO.getMenu(item.getMenuId());

            if (menu != null) {
                double itemPrice = menu.getPrice();
                double itemTotal = itemPrice * item.getQuantity();
                grandTotal += itemTotal;
                totalQuantity += item.getQuantity();

                Restaurant restaurant = restaurantDAO.getRestaurant(menu.getRestaurantId());
                String restaurantName = (restaurant != null) ? restaurant.getName() : "Tap Foods Partner";

                sb.append("{");
                sb.append("\"cartItemId\":").append(item.getCartItemId()).append(",");
                sb.append("\"menuId\":").append(menu.getMenuId()).append(",");
                sb.append("\"restaurantId\":").append(menu.getRestaurantId()).append(",");
                sb.append("\"restaurantName\":\"").append(escapeJson(restaurantName)).append("\",");
                sb.append("\"itemName\":\"").append(escapeJson(menu.getItemName())).append("\",");
                sb.append("\"price\":").append(itemPrice).append(",");
                sb.append("\"quantity\":").append(item.getQuantity()).append(",");
                sb.append("\"itemTotal\":").append(itemTotal).append(",");
                sb.append("\"imagePath\":\"").append(escapeJson(menu.getImagePath())).append("\"");
                sb.append("}");

                if (i < cartItems.size() - 1) {
                    sb.append(",");
                }
            }
        }

        sb.append("],");
        sb.append("\"totalQuantity\":").append(totalQuantity).append(",");
        sb.append("\"grandTotal\":").append(grandTotal);
        sb.append("}");

        out.write(sb.toString());
        out.flush();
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
        String action = request.getParameter("action");
        if (action == null || action.trim().isEmpty()) {
            action = "add";
        }

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        try {
            if ("add".equalsIgnoreCase(action)) {
                String menuIdStr = request.getParameter("menuId");
                String qtyStr = request.getParameter("quantity");
                int menuId = Integer.parseInt(menuIdStr.trim());
                int qty = (qtyStr != null && !qtyStr.trim().isEmpty()) ? Integer.parseInt(qtyStr.trim()) : 1;

                CartItem existing = cartItemDAO.getCartItemByUserAndMenu(user.getUserId(), menuId);
                if (existing != null) {
                    existing.setQuantity(existing.getQuantity() + qty);
                    cartItemDAO.updateCartItem(existing);
                } else {
                    CartItem newItem = new CartItem(user.getUserId(), menuId, qty);
                    cartItemDAO.addCartItem(newItem);
                }
                int totalCount = getCartItemCount(user.getUserId());
                out.write("{\"status\":\"success\",\"message\":\"Item added to cart\",\"cartCount\":" + totalCount + "}");

            } else if ("update".equalsIgnoreCase(action)) {
                String cartItemIdStr = request.getParameter("cartItemId");
                String qtyStr = request.getParameter("quantity");
                int cartItemId = Integer.parseInt(cartItemIdStr.trim());
                int qty = Integer.parseInt(qtyStr.trim());

                if (qty <= 0) {
                    cartItemDAO.deleteCartItem(cartItemId);
                } else {
                    CartItem item = cartItemDAO.getCartItem(cartItemId);
                    if (item != null && item.getUserId() == user.getUserId()) {
                        item.setQuantity(qty);
                        cartItemDAO.updateCartItem(item);
                    }
                }
                int totalCount = getCartItemCount(user.getUserId());
                out.write("{\"status\":\"success\",\"message\":\"Cart updated\",\"cartCount\":" + totalCount + "}");

            } else if ("delete".equalsIgnoreCase(action)) {
                String cartItemIdStr = request.getParameter("cartItemId");
                int cartItemId = Integer.parseInt(cartItemIdStr.trim());
                CartItem item = cartItemDAO.getCartItem(cartItemId);
                if (item != null && item.getUserId() == user.getUserId()) {
                    cartItemDAO.deleteCartItem(cartItemId);
                }
                int totalCount = getCartItemCount(user.getUserId());
                out.write("{\"status\":\"success\",\"message\":\"Item removed from cart\",\"cartCount\":" + totalCount + "}");

            } else if ("clear".equalsIgnoreCase(action)) {
                cartItemDAO.deleteCartItemsByUser(user.getUserId());
                out.write("{\"status\":\"success\",\"message\":\"Cart cleared\",\"cartCount\":0}");

            } else {
                out.write("{\"status\":\"error\",\"message\":\"Unknown action\"}");
            }
        } catch (Exception e) {
            e.printStackTrace();
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.write("{\"status\":\"error\",\"message\":\"" + escapeJson(e.getMessage()) + "\"}");
        }
        out.flush();
    }

    private int getCartItemCount(int userId) {
        List<CartItem> list = cartItemDAO.getCartItemsByUser(userId);
        int total = 0;
        for (CartItem c : list) {
            total += c.getQuantity();
        }
        return total;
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
