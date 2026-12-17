package com.example.Arabi.repository;

import com.example.Arabi.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order,Long> {

    List<Order> findOrderByUserId(Long userId);
}
