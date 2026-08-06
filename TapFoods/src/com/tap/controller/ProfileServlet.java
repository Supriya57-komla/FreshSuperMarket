package com.tap.controller;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.ServletException;
import java.io.IOException;
import java.io.PrintWriter;

import com.tap.dao.UserDAO;
import com.tap.daoimpl.UserDAOImpl;
import com.tap.model.User;

public class ProfileServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private UserDAO userDAO;

    @Override
    public void init() throws ServletException {
        userDAO = new UserDAOImpl();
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

        User sessionUser = (User) session.getAttribute("user");
        User dbUser = userDAO.getUser(sessionUser.getUserId());
        if (dbUser == null) {
            dbUser = sessionUser;
        }

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        StringBuilder sb = new StringBuilder();
        sb.append("{");
        sb.append("\"status\":\"success\",");
        sb.append("\"userId\":").append(dbUser.getUserId()).append(",");
        sb.append("\"username\":\"").append(escapeJson(dbUser.getUsername())).append("\",");
        sb.append("\"email\":\"").append(escapeJson(dbUser.getEmail())).append("\",");
        sb.append("\"address\":\"").append(escapeJson(dbUser.getAddress())).append("\",");
        sb.append("\"role\":\"").append(escapeJson(dbUser.getRole())).append("\",");
        sb.append("\"createdDate\":\"").append(dbUser.getCreatedDate() != null ? dbUser.getCreatedDate().toString() : "").append("\"");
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
        String newAddress = request.getParameter("address");

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        if (newAddress != null && !newAddress.trim().isEmpty()) {
            user.setAddress(newAddress.trim());
            userDAO.updateUser(user);
            session.setAttribute("user", user);
            out.write("{\"status\":\"success\",\"message\":\"Address updated successfully!\"}");
        } else {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.write("{\"status\":\"error\",\"message\":\"Address cannot be empty.\"}");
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
