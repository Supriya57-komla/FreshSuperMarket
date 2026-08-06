package com.tap.dao;

import com.tap.model.CartItem;
import java.util.List;

public interface CartItemDAO {
    void addCartItem(CartItem cartItem);
    CartItem getCartItem(int cartItemId);
    void updateCartItem(CartItem cartItem);
    void deleteCartItem(int cartItemId);
    List<CartItem> getAllCartItems();
    List<CartItem> getCartItemsByUser(int userId);
    CartItem getCartItemByUserAndMenu(int userId, int menuId);
    void deleteCartItemsByUser(int userId);
}
