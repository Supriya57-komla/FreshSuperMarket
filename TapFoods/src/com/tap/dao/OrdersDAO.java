package com.tap.dao;

import com.tap.model.Orders;
import java.util.List;

public interface OrdersDAO {
    void addOrder(Orders order);
    Orders getOrder(int orderId);
    void updateOrder(Orders order);
    void deleteOrder(int orderId);
    List<Orders> getAllOrders();
    List<Orders> getOrdersByUser(int userId);
}
