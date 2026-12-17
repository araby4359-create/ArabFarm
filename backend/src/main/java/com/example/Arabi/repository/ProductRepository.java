package com.example.Arabi.repository;

import com.example.Arabi.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product,Long> {
    Page<Product> findProductByCategoryId(Long categoryId, Pageable pageable);
    Page<Product> findProductByNameContaining(String name, Pageable pageable);
}
