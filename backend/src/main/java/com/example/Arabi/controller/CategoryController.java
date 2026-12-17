package com.example.Arabi.controller;

import com.example.Arabi.model.Category;
import com.example.Arabi.service.CategoryService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/category")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CategoryController {
    private final CategoryService categoryService;
    @GetMapping("/get-categories")
    public List<Category> getCategories(){
        return categoryService.getCategories();
    }

}
