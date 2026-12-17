package com.example.Arabi.service;

import com.example.Arabi.model.Order;

import java.util.List;

public interface OrderService {
    Order createOrder(Order order);
    List<Order> getOrders();
    List<Order> getUserOrders(Long userId);
    Order updateOrderStatus(Long id,Order updatedOrder);

}
