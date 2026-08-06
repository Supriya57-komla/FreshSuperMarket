package com.tap.controller;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.ServletException;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import com.tap.dao.RestaurantDAO;
import com.tap.daoimpl.RestaurantDAOImpl;
import com.tap.model.Restaurant;
import com.tap.model.User;

public class RestaurantServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private RestaurantDAO restaurantDAO;

    @Override
    public void init() throws ServletException {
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
        List<Restaurant> list = restaurantDAO.getAllRestaurants();

        // Seed default restaurants if none exist
        if (list.isEmpty()) {
            seedRestaurants(restaurantDAO, user);
            list = restaurantDAO.getAllRestaurants();
        }

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();
        out.write(toJson(list));
        out.flush();
    }

    private void seedRestaurants(RestaurantDAO dao, User admin) {
        Restaurant r1 = new Restaurant("Royal Bengal Biryani", "Bengali, Mughlai", 35, "Salt Lake, Sector V, Kolkata", admin.getUserId(), 4.8, true, "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop");
        Restaurant r2 = new Restaurant("The Pizza Cafe", "Italian, Fast Food", 25, "Park Street, Kolkata", admin.getUserId(), 4.5, true, "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop");
        Restaurant r3 = new Restaurant("Gourmet Burger Kitchen", "American, Continental", 30, "Ballygunge, Kolkata", admin.getUserId(), 4.2, true, "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop");
        Restaurant r4 = new Restaurant("Shanti Sagar", "South Indian, Vegetarian", 20, "Jayanagar, Bangalore", admin.getUserId(), 4.6, true, "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop");
        Restaurant r5 = new Restaurant("Sushi World", "Japanese, Asian", 45, "Indiranagar, Bangalore", admin.getUserId(), 4.7, true, "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=600&auto=format&fit=crop");
        dao.addRestaurant(r1);
        dao.addRestaurant(r2);
        dao.addRestaurant(r3);
        dao.addRestaurant(r4);
        dao.addRestaurant(r5);
    }

    private String toJson(List<Restaurant> list) {
        StringBuilder sb = new StringBuilder();
        sb.append("[");
        for (int i = 0; i < list.size(); i++) {
            Restaurant r = list.get(i);
            sb.append("{");
            sb.append("\"restaurantId\":").append(r.getRestaurantId()).append(",");
            sb.append("\"name\":\"").append(escapeJson(r.getName())).append("\",");
            sb.append("\"cuisineType\":\"").append(escapeJson(r.getCuisineType())).append("\",");
            sb.append("\"deliveryTime\":").append(r.getDeliveryTime()).append(",");
            sb.append("\"address\":\"").append(escapeJson(r.getAddress())).append("\",");
            sb.append("\"adminId\":").append(r.getAdminId()).append(",");
            sb.append("\"rating\":").append(r.getRating()).append(",");
            sb.append("\"isActive\":").append(r.isActive()).append(",");
            sb.append("\"imagePath\":\"").append(escapeJson(r.getImagePath())).append("\"");
            sb.append("}");
            if (i < list.size() - 1) {
                sb.append(",");
            }
        }
        sb.append("]");
        return sb.toString();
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
