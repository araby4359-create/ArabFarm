package com.example.Arabi.service;

import com.example.Arabi.model.Product;
import org.springframework.data.domain.Page;

public interface ProductService {
    Product createProduct(Product product);
    Page<Product> getProducts(int pageNumber,int pageSize);
    Page<Product> getProductsByCategory(Long categoryId,int pageNumber,int pageSize);
    Page<Product> searchProducts(String name,int pageNumber,int pageSize);
    Product getProductById(Long id);
    Product updateProduct(Long id,Product updatedProduct);
    void deleteProduct(Long id);

}
