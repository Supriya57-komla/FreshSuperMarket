package com.tap.controller;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.ServletException;
import java.io.IOException;

import com.tap.model.User;
import com.tap.service.UserService;

public class RegisterServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private UserService userService;

    @Override
    public void init() throws ServletException {
        userService = new UserService();
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.sendRedirect("register.html");
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Retrieve form parameters
        String username = request.getParameter("username");
        String email = request.getParameter("email");
        String password = request.getParameter("password");
        String address = request.getParameter("address");
        String role = request.getParameter("role");

        // Input validation
        if (username == null || username.trim().isEmpty() ||
            email == null || email.trim().isEmpty() ||
            password == null || password.trim().isEmpty() ||
            address == null || address.trim().isEmpty() ||
            role == null || role.trim().isEmpty()) {
            
            response.sendRedirect("register.html?error=fields");
            return;
        }

        try {
            if (userService.usernameExists(username.trim())) {
                response.sendRedirect("register.html?error=duplicate_username");
                return;
            }

            if (userService.emailExists(email.trim())) {
                response.sendRedirect("register.html?error=duplicate_email");
                return;
            }

            // Instantiate User model
            User user = new User(username.trim(), email.trim(), password, address.trim(), role);

            // Save details via the Data Management Service (UserService)
            boolean success = userService.registerUser(user);

            if (success) {
                // Success redirection to success.html
                response.sendRedirect("success.html");
            } else {
                // Failure redirection to register.html with validation error code
                response.sendRedirect("register.html?error=validation");
            }
        } catch (Exception e) {
            e.printStackTrace();
            // Unknown server error redirection
            response.sendRedirect("register.html?error=unknown");
        }
    }
}
