package com.tap.model;

public class CartItem {
    private int cartItemId;
    private int userId;
    private int menuId;
    private int quantity;

    // Zero-parameter constructor
    public CartItem() {
    }

    // Constructor without cartItemId
    public CartItem(int userId, int menuId, int quantity) {
        this.userId = userId;
        this.menuId = menuId;
        this.quantity = quantity;
    }

    // Constructor with all fields
    public CartItem(int cartItemId, int userId, int menuId, int quantity) {
        this.cartItemId = cartItemId;
        this.userId = userId;
        this.menuId = menuId;
        this.quantity = quantity;
    }

    // Getters and Setters
    public int getCartItemId() {
        return cartItemId;
    }

    public void setCartItemId(int cartItemId) {
        this.cartItemId = cartItemId;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public int getMenuId() {
        return menuId;
    }

    public void setMenuId(int menuId) {
        this.menuId = menuId;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    @Override
    public String toString() {
        return "CartItem{" +
                "cartItemId=" + cartItemId +
                ", userId=" + userId +
                ", menuId=" + menuId +
                ", quantity=" + quantity +
                '}';
    }
}
