package com.example.Arabi.controller;

import com.example.Arabi.model.Order;
import com.example.Arabi.service.OrderService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/order")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService orderService;
    @PostMapping("/create")
    public Order createOrder(@RequestBody Order order){
        return orderService.createOrder(order);
    }
    @GetMapping("/get-orders")
    public List<Order> getOrders(){
        return orderService.getOrders();
    }
    @GetMapping("/get-user-orders/{userId}")
    public List<Order> getUserOrders(@PathVariable Long userId){
        return orderService.getUserOrders(userId);
    }
    @PatchMapping("/update-order-by-id/{id}")
    public Order updateOrder(@PathVariable Long id,@RequestBody Order updatedOrder){
        return orderService.updateOrderStatus(id,updatedOrder);
    }

}
