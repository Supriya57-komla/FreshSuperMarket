package com.tap.daoimpl;

import com.tap.dao.RestaurantDAO;
import com.tap.model.Restaurant;
import com.tap.utility.DBConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class RestaurantDAOImpl implements RestaurantDAO {

    private static final String INSERT_QUERY = "INSERT INTO restaurant (name, cuisine_type, delivery_time, address, admin_id, rating, is_active, image_path) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    private static final String SELECT_BY_ID = "SELECT * FROM restaurant WHERE restaurant_id = ?";
    private static final String UPDATE_QUERY = "UPDATE restaurant SET name = ?, cuisine_type = ?, delivery_time = ?, address = ?, admin_id = ?, rating = ?, is_active = ?, image_path = ? WHERE restaurant_id = ?";
    private static final String DELETE_QUERY = "DELETE FROM restaurant WHERE restaurant_id = ?";
    private static final String SELECT_ALL = "SELECT * FROM restaurant";

    @Override
    public void addRestaurant(Restaurant restaurant) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(INSERT_QUERY, Statement.RETURN_GENERATED_KEYS)) {
            preparedStatement.setString(1, restaurant.getName());
            preparedStatement.setString(2, restaurant.getCuisineType());
            preparedStatement.setInt(3, restaurant.getDeliveryTime());
            preparedStatement.setString(4, restaurant.getAddress());
            
            if (restaurant.getAdminId() > 0) {
                preparedStatement.setInt(5, restaurant.getAdminId());
            } else {
                preparedStatement.setNull(5, java.sql.Types.INTEGER);
            }
            
            preparedStatement.setDouble(6, restaurant.getRating());
            preparedStatement.setBoolean(7, restaurant.isActive());
            preparedStatement.setString(8, restaurant.getImagePath());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Restaurant insert rows affected: " + rowsAffected);

            try (ResultSet generatedKeys = preparedStatement.getGeneratedKeys()) {
                if (generatedKeys.next()) {
                    restaurant.setRestaurantId(generatedKeys.getInt(1));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public Restaurant getRestaurant(int restaurantId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return null;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(SELECT_BY_ID)) {
            preparedStatement.setInt(1, restaurantId);
            try (ResultSet resultSet = preparedStatement.executeQuery()) {
                if (resultSet.next()) {
                    return extractRestaurantFromResultSet(resultSet);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public void updateRestaurant(Restaurant restaurant) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(UPDATE_QUERY)) {
            preparedStatement.setString(1, restaurant.getName());
            preparedStatement.setString(2, restaurant.getCuisineType());
            preparedStatement.setInt(3, restaurant.getDeliveryTime());
            preparedStatement.setString(4, restaurant.getAddress());
            
            if (restaurant.getAdminId() > 0) {
                preparedStatement.setInt(5, restaurant.getAdminId());
            } else {
                preparedStatement.setNull(5, java.sql.Types.INTEGER);
            }
            
            preparedStatement.setDouble(6, restaurant.getRating());
            preparedStatement.setBoolean(7, restaurant.isActive());
            preparedStatement.setString(8, restaurant.getImagePath());
            preparedStatement.setInt(9, restaurant.getRestaurantId());

            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Restaurant update rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public void deleteRestaurant(int restaurantId) {
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return;
        }

        try (PreparedStatement preparedStatement = connection.prepareStatement(DELETE_QUERY)) {
            preparedStatement.setInt(1, restaurantId);
            int rowsAffected = preparedStatement.executeUpdate();
            System.out.println("Restaurant delete rows affected: " + rowsAffected);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    @Override
    public List<Restaurant> getAllRestaurants() {
        List<Restaurant> restaurantList = new ArrayList<>();
        Connection connection = DBConnection.getConnection();
        if (connection == null) {
            return restaurantList;
        }

        try (Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery(SELECT_ALL)) {
            while (resultSet.next()) {
                restaurantList.add(extractRestaurantFromResultSet(resultSet));
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return restaurantList;
    }

    private Restaurant extractRestaurantFromResultSet(ResultSet resultSet) throws SQLException {
        Restaurant restaurant = new Restaurant();
        restaurant.setRestaurantId(resultSet.getInt("restaurant_id"));
        restaurant.setName(resultSet.getString("name"));
        restaurant.setCuisineType(resultSet.getString("cuisine_type"));
        restaurant.setDeliveryTime(resultSet.getInt("delivery_time"));
        restaurant.setAddress(resultSet.getString("address"));
        restaurant.setAdminId(resultSet.getInt("admin_id"));
        restaurant.setRating(resultSet.getDouble("rating"));
        restaurant.setActive(resultSet.getBoolean("is_active"));
        restaurant.setImagePath(resultSet.getString("image_path"));
        return restaurant;
    }
}
