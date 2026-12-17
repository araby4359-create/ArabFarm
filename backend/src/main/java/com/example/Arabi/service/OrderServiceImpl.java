package com.example.Arabi.service;

import com.example.Arabi.model.Order;
import com.example.Arabi.model.Status;
import com.example.Arabi.model.User;
import com.example.Arabi.repository.OrderRepository;
import com.example.Arabi.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements  OrderService{
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    @Override
    public Order createOrder(Order order){
        User user=userRepository.findById(order.getUser().getId()).get();
        order.setUser(user);
        order.setStatus(Status.NEW);
        return orderRepository.save(order);
    }
    @Override
    public List<Order> getOrders(){
        return orderRepository.findAll();
    }
    @Override
    public List<Order> getUserOrders(Long userId){
        return orderRepository.findOrderByUserId(userId);
    }
    @Override
    public Order updateOrderStatus(Long id,Order updatedOrder){
        Optional<Order> found=orderRepository.findById(id);
        if (found.isEmpty()){
            return null;
        }
        Order order=found.get();
        order.setStatus(updatedOrder.getStatus());
        return orderRepository.save(order);
    }

}
