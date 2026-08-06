package com.tap.main;

import com.tap.service.UserService;
import com.tap.model.User;
import com.tap.utility.DBConnection;

public class TestLogin {
    public static void main(String[] args) {
        try {
            UserService userService = new UserService();
            
            // Test user 1
            String email1 = "supriyakomala57@gmail.com";
            String pass1 = "31012005";
            User u1 = userService.loginUser(email1, pass1);
            System.out.println("Login test 1 (" + email1 + " / " + pass1 + "): " + (u1 != null ? "SUCCESS (User ID: " + u1.getUserId() + ")" : "FAILED"));

            // Test user 2
            String email2 = "supriya@gmail.com";
            String pass2 = "lucky@123";
            User u2 = userService.loginUser(email2, pass2);
            System.out.println("Login test 2 (" + email2 + " / " + pass2 + "): " + (u2 != null ? "SUCCESS (User ID: " + u2.getUserId() + ")" : "FAILED"));

            // Test non-existent user
            String email3 = "nonexistent@gmail.com";
            String pass3 = "wrongpass";
            User u3 = userService.loginUser(email3, pass3);
            System.out.println("Login test 3 (" + email3 + " / " + pass3 + "): " + (u3 != null ? "SUCCESS" : "FAILED (Expected)"));

        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            DBConnection.closeConnection();
        }
    }
}
