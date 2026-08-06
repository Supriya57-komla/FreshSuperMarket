package com.tap.daoimpl;

import com.tap.dao.MenuDAO;
import com.tap.model.Menu;
import com.tap.utility.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class MenuDAOImpl implements MenuDAO {

    private static final String INSERT_QUERY = "INSERT INTO menu (restaurant_id, item_name, description, price, is_available, image_path) VALUES (?, ?, ?, ?, ?, ?)";
    private static final String SELECT_BY_ID = "SELECT * FROM menu WHERE menu_id = ?";
    private static final String UPDATE_QUERY = "UPDATE menu SET restaurant_id = ?, item_name = ?, description = ?, price = ?, is_available = ?, image_path = ? WHERE menu_id = ?";
    private static final String DELETE_QUERY = "DELETE FROM menu WHERE menu_id = ?";
    private static final String SELECT_ALL = "SELECT * FROM menu";
    private static final String SELECT_BY_RESTAURANT_ID = "SELECT * FROM menu WHERE restaurant_id = ?";

    @Override
    public void addMenu(Menu menu) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(INSERT_QUERY, Statement.RETURN_GENERATED_KEYS)) {
            preparedStatement.setInt(1, menu.getRestaurantId());
            preparedStatement.setString(2, menu.getItemName());
            preparedStatement.setString(3, menu.getDescription());
            preparedStatement.setDouble(4, menu.getPrice());
            preparedStatement.setBoolean(5, menu.isAvailable());
            preparedStatement.setString(6, menu.getImagePath());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Menu insert rows affected: " + rowsAffected);

            try (ResultSet generatedKeys = preparedStatement.getGeneratedKeys()) {
                if (generatedKeys.next()) {
                    menu.setMenuId(generatedKeys.getInt(1));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public Menu getMenu(int menuId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return null;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_ID)) {
            preparedStatement.setInt(1, menuId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                if (resultSet.next()) {
                    return extractMenuFromResultSet(resultSet);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public void updateMenu(Menu menu) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(UPDATE_QUERY)) {
            preparedStatement.setInt(1, menu.getRestaurantId());
            preparedStatement.setString(2, menu.getItemName());
            preparedStatement.setString(3, menu.getDescription());
            preparedStatement.setDouble(4, menu.getPrice());
            preparedStatement.setBoolean(5, menu.isAvailable());
            preparedStatement.setString(6, menu.getImagePath());
            preparedStatement.setInt(7, menu.getMenuId());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Menu update rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public void deleteMenu(int menuId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(DELETE_QUERY)) {
            preparedStatement.setInt(1, menuId);
            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Menu delete rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public List<Menu> getAllMenus() {
        List<Menu> menuList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return menuList;
        }

        try (Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery(SELECT_ALL)) {
            while (resultSet.next()) {
                menuList.add(extractMenuFromResultSet(resultSet));
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return menuList;
    }

    @Override
    public List<Menu> getMenusByRestaurant(int restaurantId) {
        List<Menu> menuList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return menuList;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_RESTAURANT_ID)) {
            preparedStatement.setInt(1, restaurantId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                while (resultSet.next()) {
                    menuList.add(extractMenuFromResultSet(resultSet));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return menuList;
    }

    private Menu extractMenuFromResultSet(ResultSet resultSet) throws SQLException {
        Menu menu = new Menu();
        menu.setMenuId(resultSet.getInt("menu_id"));
        menu.setRestaurantId(resultSet.getInt("restaurant_id"));
        menu.setItemName(resultSet.getString("item_name"));
        menu.setDescription(resultSet.getString("description"));
        menu.setPrice(resultSet.getDouble("price"));
        menu.setAvailable(resultSet.getBoolean("is_available"));
        menu.setImagePath(resultSet.getString("image_path"));
        return menu;
    }
}
