package com.tap.daoimpl;

import com.tap.dao.OrdersDAO;
import com.tap.model.Orders;
import com.tap.utility.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class OrdersDAOImpl implements OrdersDAO {

    private static final String INSERT_QUERY = "INSERT INTO orders (user_id, restaurant_id, total_amount, status, payment_mode) VALUES (?, ?, ?, ?, ?)";
    private static final String SELECT_BY_ID = "SELECT * FROM orders WHERE order_id = ?";
    private static final String UPDATE_QUERY = "UPDATE orders SET user_id = ?, restaurant_id = ?, total_amount = ?, status = ?, payment_mode = ? WHERE order_id = ?";
    private static final String DELETE_QUERY = "DELETE FROM orders WHERE order_id = ?";
    private static final String SELECT_ALL = "SELECT * FROM orders";
    private static final String SELECT_BY_USER_ID = "SELECT * FROM orders WHERE user_id = ?";

    @Override
    public void addOrder(Orders order) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(INSERT_QUERY, Statement.RETURN_GENERATED_KEYS)) {
            preparedStatement.setInt(1, order.getUserId());
            preparedStatement.setInt(2, order.getRestaurantId());
            preparedStatement.setDouble(3, order.getTotalAmount());
            preparedStatement.setString(4, order.getStatus());
            preparedStatement.setString(5, order.getPaymentMode());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Orders insert rows affected: " + rowsAffected);

            try (ResultSet generatedKeys = preparedStatement.getGeneratedKeys()) {
                if (generatedKeys.next()) {
                    order.setOrderId(generatedKeys.getInt(1));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public Orders getOrder(int orderId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return null;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_ID)) {
            preparedStatement.setInt(1, orderId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                if (resultSet.next()) {
                    return extractOrdersFromResultSet(resultSet);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public void updateOrder(Orders order) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(UPDATE_QUERY)) {
            preparedStatement.setInt(1, order.getUserId());
            preparedStatement.setInt(2, order.getRestaurantId());
            preparedStatement.setDouble(3, order.getTotalAmount());
            preparedStatement.setString(4, order.getStatus());
            preparedStatement.setString(5, order.getPaymentMode());
            preparedStatement.setInt(6, order.getOrderId());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Orders update rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public void deleteOrder(int orderId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(DELETE_QUERY)) {
            preparedStatement.setInt(1, orderId);
            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Orders delete rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public List<Orders> getAllOrders() {
        List<Orders> ordersList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return ordersList;
        }

        try (Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery(SELECT_ALL)) {
            while (resultSet.next()) {
                ordersList.add(extractOrdersFromResultSet(resultSet));
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return ordersList;
    }

    @Override
    public List<Orders> getOrdersByUser(int userId) {
        List<Orders> ordersList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return ordersList;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_USER_ID)) {
            preparedStatement.setInt(1, userId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                while (resultSet.next()) {
                    ordersList.add(extractOrdersFromResultSet(resultSet));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return ordersList;
    }

    private Orders extractOrdersFromResultSet(ResultSet resultSet) throws SQLException {
        Orders order = new Orders();
        order.setOrderId(resultSet.getInt("order_id"));
        order.setUserId(resultSet.getInt("user_id"));
        order.setRestaurantId(resultSet.getInt("restaurant_id"));
        order.setOrderDate(resultSet.getTimestamp("order_date"));
        order.setTotalAmount(resultSet.getDouble("total_amount"));
        order.setStatus(resultSet.getString("status"));
        order.setPaymentMode(resultSet.getString("payment_mode"));
        return order;
    }
}
