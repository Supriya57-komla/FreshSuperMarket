package com.tap.daoimpl;

import com.tap.dao.OrderItemDAO;
import com.tap.model.OrderItem;
import com.tap.utility.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class OrderItemDAOImpl implements OrderItemDAO {

    private static final String INSERT_QUERY = "INSERT INTO order_item (order_id, menu_id, quantity, item_total) VALUES (?, ?, ?, ?)";
    private static final String SELECT_BY_ID = "SELECT * FROM order_item WHERE order_item_id = ?";
    private static final String UPDATE_QUERY = "UPDATE order_item SET order_id = ?, menu_id = ?, quantity = ?, item_total = ? WHERE order_item_id = ?";
    private static final String DELETE_QUERY = "DELETE FROM order_item WHERE order_item_id = ?";
    private static final String SELECT_ALL = "SELECT * FROM order_item";
    private static final String SELECT_BY_ORDER_ID = "SELECT * FROM order_item WHERE order_id = ?";

    @Override
    public void addOrderItem(OrderItem orderItem) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(INSERT_QUERY, Statement.RETURN_GENERATED_KEYS)) {
            preparedStatement.setInt(1, orderItem.getOrderId());
            preparedStatement.setInt(2, orderItem.getMenuId());
            preparedStatement.setInt(3, orderItem.getQuantity());
            preparedStatement.setDouble(4, orderItem.getItemTotal());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("OrderItem insert rows affected: " + rowsAffected);

            try (ResultSet generatedKeys = preparedStatement.getGeneratedKeys()) {
                if (generatedKeys.next()) {
                    orderItem.setOrderItemId(generatedKeys.getInt(1));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public OrderItem getOrderItem(int orderItemId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return null;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_ID)) {
            preparedStatement.setInt(1, orderItemId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                if (resultSet.next()) {
                    return extractOrderItemFromResultSet(resultSet);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public void updateOrderItem(OrderItem orderItem) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(UPDATE_QUERY)) {
            preparedStatement.setInt(1, orderItem.getOrderId());
            preparedStatement.setInt(2, orderItem.getMenuId());
            preparedStatement.setInt(3, orderItem.getQuantity());
            preparedStatement.setDouble(4, orderItem.getItemTotal());
            preparedStatement.setInt(5, orderItem.getOrderItemId());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("OrderItem update rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public void deleteOrderItem(int orderItemId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(DELETE_QUERY)) {
            preparedStatement.setInt(1, orderItemId);
            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("OrderItem delete rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public List<OrderItem> getAllOrderItems() {
        List<OrderItem> orderItemList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return orderItemList;
        }

        try (Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery(SELECT_ALL)) {
            while (resultSet.next()) {
                orderItemList.add(extractOrderItemFromResultSet(resultSet));
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return orderItemList;
    }

    @Override
    public List<OrderItem> getOrderItemsByOrder(int orderId) {
        List<OrderItem> orderItemList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return orderItemList;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_ORDER_ID)) {
            preparedStatement.setInt(1, orderId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                while (resultSet.next()) {
                    orderItemList.add(extractOrderItemFromResultSet(resultSet));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return orderItemList;
    }

    private OrderItem extractOrderItemFromResultSet(ResultSet resultSet) throws SQLException {
        OrderItem orderItem = new OrderItem();
        orderItem.setOrderItemId(resultSet.getInt("order_item_id"));
        orderItem.setOrderId(resultSet.getInt("order_id"));
        orderItem.setMenuId(resultSet.getInt("menu_id"));
        orderItem.setQuantity(resultSet.getInt("quantity"));
        orderItem.setItemTotal(resultSet.getDouble("item_total"));
        return orderItem;
    }
}
