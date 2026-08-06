package com.tap.main;

import com.tap.dao.UserDAO;
import com.tap.daoimpl.UserDAOImpl;
import com.tap.model.User;
import com.tap.utility.DBConnection;
import java.util.List;

public class CheckUsers {
    public static void main(String[] args) {
        try {
            UserDAO userDAO = new UserDAOImpl();
            List<User> users = userDAO.getAllUsers();
            System.out.println("--- CURRENT USERS IN DB ---");
            if (users.isEmpty()) {
                System.out.println("No users found in the database.");
            } else {
                for (User u : users) {
                    System.out.println("ID: " + u.getUserId() + 
                                       " | Username: " + u.getUsername() + 
                                       " | Email: " + u.getEmail() + 
                                       " | Password: " + u.getPassword() + 
                                       " | Role: " + u.getRole() + 
                                       " | Created: " + u.getCreatedDate());
                }
            }
            System.out.println("---------------------------");
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            DBConnection.closeConnection();
        }
    }
}
