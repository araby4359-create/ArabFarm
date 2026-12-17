package com.example.Arabi.controller;

import com.example.Arabi.model.Product;
import com.example.Arabi.service.ProductService;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/product")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;
    @PostMapping("/create")
    public Product createProduct(@RequestBody Product product){
        return productService.createProduct(product);
    }
    @GetMapping("/get-products")
    public Page<Product> getProducts(@RequestParam(defaultValue = "0") int pageNumber,
                                     @RequestParam(defaultValue = "12") int pageSize){
        return productService.getProducts(pageNumber,pageSize);
    }
    @GetMapping("/get-products-by-category/{categoryId}")
    public Page<Product> getProductsByCategory(@PathVariable Long categoryId,
                                               @RequestParam(defaultValue = "0") int pageNumber,
                                               @RequestParam(defaultValue = "12") int pageSize){
        return productService.getProductsByCategory(categoryId,pageNumber,pageSize);
    }
    @GetMapping("/search")
    public Page<Product> searchProducts(@RequestParam String name,
                                        @RequestParam(defaultValue = "0") int pageNumber,
                                        @RequestParam(defaultValue = "12") int pageSize){
        return productService.searchProducts(name,pageNumber,pageSize);
    }
    @GetMapping("/get-product-by-id/{id}")
    public Product getProductById(@PathVariable Long id){
        return productService.getProductById(id);
    }
    @PatchMapping("/update-product-by-id/{id}")
    public Product updateProduct(@PathVariable Long id,@RequestBody Product updatedProduct){
        return productService.updateProduct(id,updatedProduct);
    }
    @DeleteMapping("/delete-product-by-id/{id}")
    public void deleteProduct(@PathVariable Long id){
        productService.deleteProduct(id);
    }

}
