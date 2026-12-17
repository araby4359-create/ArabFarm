package com.example.Arabi.service;

import com.example.Arabi.model.Category;
import com.example.Arabi.model.Product;
import com.example.Arabi.repository.CategoryRepository;
import com.example.Arabi.repository.ProductRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements  ProductService{
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    @Override
    public Product createProduct(Product product){
        Category category=categoryRepository.findById(product.getCategory().getId()).get();
        product.setCategory(category);
        return productRepository.save(product);
    }
    @Override
    public Page<Product> getProducts(int pageNumber,int pageSize){
        Pageable pageable=PageRequest.of(pageNumber,pageSize);
        return productRepository.findAll(pageable);
    }
    @Override
    public Page<Product> getProductsByCategory(Long categoryId,int pageNumber,int pageSize){
        Pageable pageable=PageRequest.of(pageNumber,pageSize);
        return productRepository.findProductByCategoryId(categoryId,pageable);
    }
    @Override
    public Page<Product> searchProducts(String name,int pageNumber,int pageSize){
        Pageable pageable=PageRequest.of(pageNumber,pageSize);
        return productRepository.findProductByNameContaining(name,pageable);
    }
    @Override
    public Product getProductById(Long id){
        Optional<Product> found=productRepository.findById(id);
        if (found.isEmpty()){
            return null;
        }
        return found.get();
    }
    @Override
    public Product updateProduct(Long id,Product updatedProduct){
        Optional<Product> found=productRepository.findById(id);
        if (found.isEmpty()){
            return null;
        }
        Product product=found.get();
        product.setName(updatedProduct.getName());
        product.setPrice(updatedProduct.getPrice());
        Category category=categoryRepository.findById(updatedProduct.getCategory().getId()).get();
        product.setCategory(category);
        return productRepository.save(product);
    }
    @Override
    public void deleteProduct(Long id){
        productRepository.deleteById(id);
    }

}
