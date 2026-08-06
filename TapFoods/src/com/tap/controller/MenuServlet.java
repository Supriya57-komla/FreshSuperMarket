package com.tap.controller;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.ServletException;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;

import com.tap.dao.MenuDAO;
import com.tap.dao.RestaurantDAO;
import com.tap.daoimpl.MenuDAOImpl;
import com.tap.daoimpl.RestaurantDAOImpl;
import com.tap.model.Menu;
import com.tap.model.Restaurant;

public class MenuServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private MenuDAO menuDAO;
    private RestaurantDAO restaurantDAO;

    @Override
    public void init() throws ServletException {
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

        String menuIdStr = request.getParameter("menuId");
        String categoryStr = request.getParameter("category");
        String restaurantIdStr = request.getParameter("restaurantId");

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        // Mode 1: Fetch single menu item by menuId (for Product Detail Page)
        if (menuIdStr != null && !menuIdStr.trim().isEmpty()) {
            try {
                int menuId = Integer.parseInt(menuIdStr.trim());
                Menu m = menuDAO.getMenu(menuId);
                if (m != null) {
                    Restaurant r = restaurantDAO.getRestaurant(m.getRestaurantId());
                    String rName = (r != null) ? r.getName() : "Gourmet Kitchen";
                    out.write(singleToJson(m, rName));
                } else {
                    response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                    out.write("{\"error\":\"Menu item not found.\"}");
                }
            } catch (NumberFormatException e) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                out.write("{\"error\":\"Invalid menuId parameter.\"}");
            }
            out.flush();
            return;
        }

        // Ensure all restaurants have seeded menus if database is empty
        ensureMenusSeeded();

        // Mode 2: Fetch desserts category across all restaurants
        if ("desserts".equalsIgnoreCase(categoryStr)) {
            List<Menu> allMenus = menuDAO.getAllMenus();
            List<Menu> desserts = new ArrayList<>();
            for (Menu m : allMenus) {
                if (isDessert(m)) {
                    desserts.add(m);
                }
            }
            out.write(toJson(desserts));
            out.flush();
            return;
        }

        // Mode 3: Fetch menu by restaurantId
        if (restaurantIdStr != null && !restaurantIdStr.trim().isEmpty()) {
            try {
                int restaurantId = Integer.parseInt(restaurantIdStr.trim());
                List<Menu> list = menuDAO.getMenusByRestaurant(restaurantId);
                if (list.isEmpty()) {
                    seedMenuForRestaurant(menuDAO, restaurantId);
                    list = menuDAO.getMenusByRestaurant(restaurantId);
                }
                out.write(toJson(list));
            } catch (NumberFormatException e) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                out.write("{\"error\":\"Invalid restaurantId parameter.\"}");
            }
            out.flush();
            return;
        }

        // Default: return all menus
        List<Menu> all = menuDAO.getAllMenus();
        out.write(toJson(all));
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

        String action = request.getParameter("action");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        if ("add".equalsIgnoreCase(action)) {
            int restaurantId = Integer.parseInt(request.getParameter("restaurantId"));
            String itemName = request.getParameter("itemName");
            String description = request.getParameter("description");
            double price = Double.parseDouble(request.getParameter("price"));
            String imagePath = request.getParameter("imagePath");
            if (imagePath == null || imagePath.trim().isEmpty()) {
                imagePath = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop";
            }

            Menu m = new Menu(restaurantId, itemName, description, price, true, imagePath);
            menuDAO.addMenu(m);
            out.write("{\"status\":\"success\",\"message\":\"Dish added successfully!\"}");
        } else if ("toggle".equalsIgnoreCase(action)) {
            int menuId = Integer.parseInt(request.getParameter("menuId"));
            Menu m = menuDAO.getMenu(menuId);
            if (m != null) {
                m.setAvailable(!m.isAvailable());
                menuDAO.updateMenu(m);
                out.write("{\"status\":\"success\",\"isAvailable\":" + m.isAvailable() + "}");
            } else {
                response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                out.write("{\"error\":\"Menu item not found.\"}");
            }
        } else if ("delete".equalsIgnoreCase(action)) {
            int menuId = Integer.parseInt(request.getParameter("menuId"));
            menuDAO.deleteMenu(menuId);
            out.write("{\"status\":\"success\",\"message\":\"Dish deleted.\"}");
        } else if ("updatePrice".equalsIgnoreCase(action)) {
            int menuId = Integer.parseInt(request.getParameter("menuId"));
            double newPrice = Double.parseDouble(request.getParameter("price"));
            Menu m = menuDAO.getMenu(menuId);
            if (m != null) {
                m.setPrice(newPrice);
                menuDAO.updateMenu(m);
                out.write("{\"status\":\"success\",\"message\":\"Price updated.\"}");
            } else {
                response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                out.write("{\"error\":\"Menu item not found.\"}");
            }
        } else {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.write("{\"error\":\"Invalid action.\"}");
        }
        out.flush();
    }

    private boolean isDessert(Menu m) {
        if (m == null) return false;
        String text = (m.getItemName() + " " + (m.getDescription() != null ? m.getDescription() : "")).toLowerCase();
        return text.contains("lava") || text.contains("brownie") || text.contains("ice cream") || 
               text.contains("shahi") || text.contains("kulfi") || text.contains("cake") || 
               text.contains("milkshake") || text.contains("dessert") || text.contains("tukda") || 
               text.contains("sweet") || text.contains("waffle") || text.contains("pastry") ||
               text.contains("sensation") || text.contains("pudding") || text.contains("coffee") ||
               text.contains("shake") || text.contains("halwa");
    }

    private void ensureMenusSeeded() {
        List<Restaurant> restaurants = restaurantDAO.getAllRestaurants();
        for (Restaurant r : restaurants) {
            List<Menu> existing = menuDAO.getMenusByRestaurant(r.getRestaurantId());
            if (existing == null || existing.isEmpty()) {
                seedMenuForRestaurant(menuDAO, r.getRestaurantId());
            }
        }
    }

    private void seedMenuForRestaurant(MenuDAO dao, int restaurantId) {
        Restaurant r = restaurantDAO.getRestaurant(restaurantId);
        String name = (r != null) ? r.getName() : "";

        if (name.contains("Biryani")) {
            dao.addMenu(new Menu(restaurantId, "Special Chicken Biryani", "Fragrant basmati rice cooked with succulent chicken, spices and saffron.", 299.00, true, "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Mutton Dum Biryani", "Slow cooked mutton with layered basmati rice, spices, herbs, and caramelized onions.", 399.00, true, "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Paneer Tikka Biryani", "Richly spiced paneer cubes layered with saffron rice and fresh mint.", 249.00, true, "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Classic Chicken Chap", "Rich Mughal chicken curry cooked in almond and cashew paste.", 229.00, true, "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Shahi Tukda Delight", "Traditional Royal Mughal bread pudding dessert fried in ghee, soaked in rabri with pistachios.", 119.00, true, "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Gulab Jamun rabri Bowl", "Warm soft milk dumplings soaked in cardamom rose syrup with thick rabri.", 99.00, true, "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600&auto=format&fit=crop"));
        } else if (name.contains("Pizza")) {
            dao.addMenu(new Menu(restaurantId, "Loaded Pepperoni Pizza", "Hand-tossed crust topped with rich tomato marinara, mozzarella cheese, and loaded with pepperoni.", 349.00, true, "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Garden Fresh Veggie Pizza", "Delicious mix of bell peppers, onions, olives, sweet corn, and mushrooms.", 299.00, true, "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Garlic Bread Sticks", "Warm oven-baked bread sticks brushed with garlic butter and herbs.", 129.00, true, "https://images.unsplash.com/photo-1573145959956-e9fae6b8bd4f?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Chocolate Lava Sensation", "Warm molten chocolate cake overflowing with rich dark cocoa fudge.", 149.00, true, "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "New York Red Velvet Cheesecake", "Creamy velvety cheesecake on a graham cracker crust.", 179.00, true, "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop"));
        } else if (name.contains("Burger")) {
            dao.addMenu(new Menu(restaurantId, "Classic Double Cheese Burger", "Juicy grilled double beef patty with melted cheddar, lettuce, and house sauce.", 189.00, true, "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Crispy Chicken Burger", "Golden fried chicken fillet with spicy mayonnaise and lettuce.", 169.00, true, "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Truffle Parmesan Fries", "Golden french fries tossed with truffle oil and grated parmesan.", 129.00, true, "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Belgian Chocolate Milkshake", "Rich, creamy shake made with Belgian dark chocolate and vanilla ice cream.", 139.00, true, "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Warm Fudge Nut Brownie", "Rich fudgy chocolate brownie topped with roasted walnuts and hot fudge.", 129.00, true, "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop"));
        } else if (name.contains("Sagar")) {
            dao.addMenu(new Menu(restaurantId, "Special Masala Dosa", "Crispy crepe made from rice batter, stuffed with spiced potato mash, served with sambar & chutneys.", 80.00, true, "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Idli Vada Combo", "Steamed rice cakes (2) and crispy lentil donut (1) served with hot sambar.", 70.00, true, "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Rava Onion Dosa", "Crispy semolina crepe with chopped onions, green chillies, and coriander.", 90.00, true, "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Filter Coffee", "Traditional South Indian chicory blend frothed milk coffee.", 30.00, true, "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Royal Mysore Pak Dessert", "Melt in mouth traditional ghee sweet dessert.", 85.00, true, "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600&auto=format&fit=crop"));
        } else if (name.contains("Sushi")) {
            dao.addMenu(new Menu(restaurantId, "Salmon Nigiri", "Sliced fresh salmon served over vinegared sushi rice (5 pieces).", 450.00, true, "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "California Sushi Roll", "Inside-out sushi roll with crab stick, cucumber, and avocado, rolled in tobiko.", 380.00, true, "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Chicken Gyoza", "Pan-fried Japanese dumplings stuffed with seasoned minced chicken.", 290.00, true, "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Matcha Green Tea Ice Cream", "Smooth artisan Japanese green tea ice cream scoop.", 120.00, true, "https://images.unsplash.com/photo-1505394033343-e38529979311?q=80&w=600&auto=format&fit=crop"));
        } else {
            dao.addMenu(new Menu(restaurantId, "Classic Fried Rice", "Wok-tossed rice with vegetables, light soy sauce, and aromatic seasoning.", 160.00, true, "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Crispy Paneer Chilli", "Paneer chunks tossed in spicy, tangy chilli sauce with bell peppers.", 210.00, true, "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop"));
            dao.addMenu(new Menu(restaurantId, "Warm Fudge Brownie", "Fudgy chocolate brownie served warm with chocolate syrup.", 110.00, true, "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop"));
        }
    }

    private String singleToJson(Menu m, String restaurantName) {
        StringBuilder sb = new StringBuilder();
        sb.append("{");
        sb.append("\"menuId\":").append(m.getMenuId()).append(",");
        sb.append("\"restaurantId\":").append(m.getRestaurantId()).append(",");
        sb.append("\"restaurantName\":\"").append(escapeJson(restaurantName)).append("\",");
        sb.append("\"itemName\":\"").append(escapeJson(m.getItemName())).append("\",");
        sb.append("\"description\":\"").append(escapeJson(m.getDescription())).append("\",");
        sb.append("\"price\":").append(m.getPrice()).append(",");
        sb.append("\"isAvailable\":").append(m.isAvailable()).append(",");
        sb.append("\"imagePath\":\"").append(escapeJson(m.getImagePath())).append("\"");
        sb.append("}");
        return sb.toString();
    }

    private String toJson(List<Menu> list) {
        StringBuilder sb = new StringBuilder();
        sb.append("[");
        for (int i = 0; i < list.size(); i++) {
            Menu m = list.get(i);
            Restaurant r = restaurantDAO.getRestaurant(m.getRestaurantId());
            String rName = (r != null) ? r.getName() : "Gourmet Kitchen";

            sb.append("{");
            sb.append("\"menuId\":").append(m.getMenuId()).append(",");
            sb.append("\"restaurantId\":").append(m.getRestaurantId()).append(",");
            sb.append("\"restaurantName\":\"").append(escapeJson(rName)).append("\",");
            sb.append("\"itemName\":\"").append(escapeJson(m.getItemName())).append("\",");
            sb.append("\"description\":\"").append(escapeJson(m.getDescription())).append("\",");
            sb.append("\"price\":").append(m.getPrice()).append(",");
            sb.append("\"isAvailable\":").append(m.isAvailable()).append(",");
            sb.append("\"imagePath\":\"").append(escapeJson(m.getImagePath())).append("\"");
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
