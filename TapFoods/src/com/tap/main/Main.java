package com.tap.main;

import com.tap.dao.*;
import com.tap.daoimpl.*;
import com.tap.model.*;
import com.tap.utility.DBConnection;

import java.sql.Connection;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        System.out.println("=================================================");
        System.out.println("   Tap Foods DAO Design Pattern Demonstration   ");
        System.out.println("=================================================");

        // Test connection first
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            System.err.println("\n[ERROR] Database connection could not be established!");
            System.err.println("Please check:");
            System.err.println("1. MySQL Server is running on localhost:3306");
            System.err.println("2. The credentials (root/root) in DBConnection.java are correct");
            System.err.println("3. The database 'tap_foods' has been created using 'tap_foods.sql'");
            return;
        }

        System.out.println("[SUCCESS] Connected to tap_foods database successfully!\n");

        try {
            // Instantiate DAOs
            UserDAO userDAO = new UserDAOImpl();
            RestaurantDAO restaurantDAO = new RestaurantDAOImpl();
            MenuDAO menuDAO = new MenuDAOImpl();
            OrdersDAO ordersDAO = new OrdersDAOImpl();
            OrderItemDAO orderItemDAO = new OrderItemDAOImpl();
            CartItemDAO cartItemDAO = new CartItemDAOImpl();

            System.out.println("-------------------------------------------------");
            System.out.println("1. Testing USER DAO");
            System.out.println("-------------------------------------------------");

            // Add User
            User newUser = new User("Rahul Sharma", "rahul@example.com", "securePass123", "123 Main St, Bangalore", "customer");
            System.out.println("Adding user: " + newUser.getUsername());
            userDAO.addUser(newUser);
            System.out.println("User added successfully! Generated User ID: " + newUser.getUserId());

            // Get User
            User fetchedUser = userDAO.getUser(newUser.getUserId());
            System.out.println("Fetched user: " + fetchedUser);

            // Update User
            fetchedUser.setAddress("456 Residency Rd, Bangalore");
            System.out.println("Updating user address...");
            userDAO.updateUser(fetchedUser);
            System.out.println("Updated user: " + userDAO.getUser(fetchedUser.getUserId()));

            System.out.println("\n-------------------------------------------------");
            System.out.println("2. Testing RESTAURANT DAO");
            System.out.println("-------------------------------------------------");

            // Add Restaurant
            Restaurant newRestaurant = new Restaurant("Paradise Biryani", "Mughlai", 30, "Indiranagar, Bangalore", fetchedUser.getUserId(), 4.5, true, "/images/paradise.jpg");
            System.out.println("Adding restaurant: " + newRestaurant.getName());
            restaurantDAO.addRestaurant(newRestaurant);
            System.out.println("Restaurant added successfully! Generated Restaurant ID: " + newRestaurant.getRestaurantId());

            // Get Restaurant
            Restaurant fetchedRestaurant = restaurantDAO.getRestaurant(newRestaurant.getRestaurantId());
            System.out.println("Fetched restaurant: " + fetchedRestaurant);

            // Update Restaurant rating
            fetchedRestaurant.setRating(4.7);
            System.out.println("Updating restaurant rating...");
            restaurantDAO.updateRestaurant(fetchedRestaurant);
            System.out.println("Updated restaurant: " + restaurantDAO.getRestaurant(fetchedRestaurant.getRestaurantId()));

            System.out.println("\n-------------------------------------------------");
            System.out.println("3. Testing MENU DAO");
            System.out.println("-------------------------------------------------");

            // Add Menu Items
            Menu newItem = new Menu(fetchedRestaurant.getRestaurantId(), "Special Chicken Biryani", "Fragrant basmati rice cooked with succulent chicken, spices and saffron.", 299.00, true, "/images/biryani.jpg");
            System.out.println("Adding menu item: " + newItem.getItemName());
            menuDAO.addMenu(newItem);
            System.out.println("Menu item added successfully! Generated Menu ID: " + newItem.getMenuId());

            // Get Menu
            Menu fetchedMenu = menuDAO.getMenu(newItem.getMenuId());
            System.out.println("Fetched menu: " + fetchedMenu);

            // Get All Menu items for restaurant
            List<Menu> restaurantMenus = menuDAO.getMenusByRestaurant(fetchedRestaurant.getRestaurantId());
            System.out.println("Menus available in restaurant: " + restaurantMenus);

            System.out.println("\n-------------------------------------------------");
            System.out.println("4. Testing CART ITEM DAO");
            System.out.println("-------------------------------------------------");

            // Add Cart Item
            CartItem cartItem = new CartItem(fetchedUser.getUserId(), fetchedMenu.getMenuId(), 2);
            System.out.println("Adding item to cart...");
            cartItemDAO.addCartItem(cartItem);
            System.out.println("Cart item added! Generated Cart Item ID: " + cartItem.getCartItemId());

            // Get Cart Items by User
            List<CartItem> userCart = cartItemDAO.getCartItemsByUser(fetchedUser.getUserId());
            System.out.println("User cart items: " + userCart);

            System.out.println("\n-------------------------------------------------");
            System.out.println("5. Testing ORDERS & ORDER ITEM DAO");
            System.out.println("-------------------------------------------------");

            // Place Order
            double totalAmount = fetchedMenu.getPrice() * cartItem.getQuantity();
            Orders newOrder = new Orders(fetchedUser.getUserId(), fetchedRestaurant.getRestaurantId(), totalAmount, "Pending", "UPI");
            System.out.println("Placing order of total amount: Rs. " + totalAmount);
            ordersDAO.addOrder(newOrder);
            System.out.println("Order placed! Generated Order ID: " + newOrder.getOrderId());

            // Add Order Items
            OrderItem orderItem = new OrderItem(newOrder.getOrderId(), fetchedMenu.getMenuId(), cartItem.getQuantity(), totalAmount);
            System.out.println("Adding order items...");
            orderItemDAO.addOrderItem(orderItem);
            System.out.println("Order item added! Generated Order Item ID: " + orderItem.getOrderItemId());

            // Fetch Order
            Orders fetchedOrder = ordersDAO.getOrder(newOrder.getOrderId());
            System.out.println("Fetched order details: " + fetchedOrder);
            System.out.println("Fetched order items details: " + orderItemDAO.getOrderItemsByOrder(newOrder.getOrderId()));

            // Update Order status
            fetchedOrder.setStatus("Delivered");
            System.out.println("Updating order status to Delivered...");
            ordersDAO.updateOrder(fetchedOrder);
            System.out.println("Updated order: " + ordersDAO.getOrder(fetchedOrder.getOrderId()));

            System.out.println("\n-------------------------------------------------");
            System.out.println("6. Clean Up / Deletion Demonstration");
            System.out.println("-------------------------------------------------");

            // Delete cart items (since order is placed)
            System.out.println("Clearing cart item...");
            cartItemDAO.deleteCartItem(cartItem.getCartItemId());
            System.out.println("Cart list after deletion: " + cartItemDAO.getCartItemsByUser(fetchedUser.getUserId()));

            // Optional cleanup of test data
            System.out.println("Deleting test order items...");
            orderItemDAO.deleteOrderItem(orderItem.getOrderItemId());
            
            System.out.println("Deleting test order...");
            ordersDAO.deleteOrder(newOrder.getOrderId());
            
            System.out.println("Deleting test menu...");
            menuDAO.deleteMenu(fetchedMenu.getMenuId());
            
            System.out.println("Deleting test restaurant...");
            restaurantDAO.deleteRestaurant(fetchedRestaurant.getRestaurantId());
            
            System.out.println("Deleting test user...");
            userDAO.deleteUser(fetchedUser.getUserId());

            System.out.println("\nAll DAO operations executed and validated successfully!");

        } catch (Exception e) {
            System.err.println("An unexpected error occurred during demo execution:");
            e.printStackTrace();
        } finally {
            DBConnection.closeConnection();
            System.out.println("\nDatabase connection closed.");
        }
    }
}
