package com.tap.daoimpl;

import com.tap.dao.CartItemDAO;
import com.tap.model.CartItem;
import com.tap.utility.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class CartItemDAOImpl implements CartItemDAO {

    private static final String INSERT_QUERY = "INSERT INTO cart_item (user_id, menu_id, quantity) VALUES (?, ?, ?)";
    private static final String SELECT_BY_ID = "SELECT * FROM cart_item WHERE cart_item_id = ?";
    private static final String UPDATE_QUERY = "UPDATE cart_item SET user_id = ?, menu_id = ?, quantity = ? WHERE cart_item_id = ?";
    private static final String DELETE_QUERY = "DELETE FROM cart_item WHERE cart_item_id = ?";
    private static final String SELECT_ALL = "SELECT * FROM cart_item";
    private static final String SELECT_BY_USER_ID = "SELECT * FROM cart_item WHERE user_id = ?";
    private static final String SELECT_BY_USER_AND_MENU = "SELECT * FROM cart_item WHERE user_id = ? AND menu_id = ?";
    private static final String DELETE_BY_USER_ID = "DELETE FROM cart_item WHERE user_id = ?";

    @Override
    public void addCartItem(CartItem cartItem) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(INSERT_QUERY, Statement.RETURN_GENERATED_KEYS)) {
            preparedStatement.setInt(1, cartItem.getUserId());
            preparedStatement.setInt(2, cartItem.getMenuId());
            preparedStatement.setInt(3, cartItem.getQuantity());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("CartItem insert rows affected: " + rowsAffected);

            try (ResultSet generatedKeys = preparedStatement.getGeneratedKeys()) {
                if (generatedKeys.next()) {
                    cartItem.setCartItemId(generatedKeys.getInt(1));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public CartItem getCartItem(int cartItemId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return null;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_ID)) {
            preparedStatement.setInt(1, cartItemId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                if (resultSet.next()) {
                    return extractCartItemFromResultSet(resultSet);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public void updateCartItem(CartItem cartItem) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(UPDATE_QUERY)) {
            preparedStatement.setInt(1, cartItem.getUserId());
            preparedStatement.setInt(2, cartItem.getMenuId());
            preparedStatement.setInt(3, cartItem.getQuantity());
            preparedStatement.setInt(4, cartItem.getCartItemId());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("CartItem update rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public void deleteCartItem(int cartItemId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(DELETE_QUERY)) {
            preparedStatement.setInt(1, cartItemId);
            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("CartItem delete rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public List<CartItem> getAllCartItems() {
        List<CartItem> cartItemList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return cartItemList;
        }

        try (Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery(SELECT_ALL)) {
            while (resultSet.next()) {
                cartItemList.add(extractCartItemFromResultSet(resultSet));
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return cartItemList;
    }

    @Override
    public List<CartItem> getCartItemsByUser(int userId) {
        List<CartItem> cartItemList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return cartItemList;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_USER_ID)) {
            preparedStatement.setInt(1, userId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                while (resultSet.next()) {
                    cartItemList.add(extractCartItemFromResultSet(resultSet));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return cartItemList;
    }

    @Override
    public CartItem getCartItemByUserAndMenu(int userId, int menuId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return null;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_USER_AND_MENU)) {
            preparedStatement.setInt(1, userId);
            preparedStatement.setInt(2, menuId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                if (resultSet.next()) {
                    return extractCartItemFromResultSet(resultSet);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public void deleteCartItemsByUser(int userId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(DELETE_BY_USER_ID)) {
            preparedStatement.setInt(1, userId);
            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Cart items cleared for user " + userId + ". Rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    private CartItem extractCartItemFromResultSet(ResultSet resultSet) throws SQLException {
        CartItem cartItem = new CartItem();
        cartItem.setCartItemId(resultSet.getInt("cart_item_id"));
        cartItem.setUserId(resultSet.getInt("user_id"));
        cartItem.setMenuId(resultSet.getInt("menu_id"));
        cartItem.setQuantity(resultSet.getInt("quantity"));
        return cartItem;
    }
}
