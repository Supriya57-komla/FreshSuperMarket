package com.tap.service;

import com.tap.dao.UserDAO;
import com.tap.daoimpl.UserDAOImpl;
import com.tap.model.User;

public class UserService {
    private UserDAO userDAO;

    public UserService() {
        this.userDAO = new UserDAOImpl();
    }

    /**
     * Manages and processes user registration.
     * Handles validation rules before saving the user to the database.
     * 
     * @param user The user details to register
     * @return true if registration is successful, false otherwise
     */
    public boolean registerUser(User user) {
        if (user == null) {
            return false;
        }

        // 1. Validate username length
        if (user.getUsername() == null || user.getUsername().trim().length() < 3) {
            return false;
        }

        // 2. Validate email structure (allowing modern TLDs up to 15 chars)
        if (user.getEmail() == null || !user.getEmail().matches("^[a-zA-Z0-9_+&*-]+(?:\\.[a-zA-Z0-9_+&*-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,15}$")) {
            return false;
        }

        // 3. Validate password length
        if (user.getPassword() == null || user.getPassword().length() < 6) {
            return false;
        }

        // 4. Persist data via DAO
        userDAO.addUser(user);

        // 5. If DB successfully generated an ID, return true
        return user.getUserId() > 0;
    }

    /**
     * Authenticates user login credentials (supports email or username).
     * 
     * @param emailOrUsername The user email or username
     * @param password The raw password
     * @return The User object if authenticated, or null otherwise
     */
    public User loginUser(String emailOrUsername, String password) {
        if (emailOrUsername == null || emailOrUsername.trim().isEmpty() || password == null || password.isEmpty()) {
            return null;
        }

        User user = userDAO.getUserByEmailOrUsername(emailOrUsername.trim());
        if (user != null && user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }

    /**
     * Checks if a user already exists with the given email.
     */
    public boolean emailExists(String email) {
        if (email == null) return false;
        User user = userDAO.getUserByEmailOrUsername(email.trim());
        return user != null && user.getEmail().equalsIgnoreCase(email.trim());
    }

    /**
     * Checks if a user already exists with the given username.
     */
    public boolean usernameExists(String username) {
        if (username == null) return false;
        User user = userDAO.getUserByEmailOrUsername(username.trim());
        return user != null && user.getUsername().equalsIgnoreCase(username.trim());
    }
}
