package com.example.Arabi.service;

import com.example.Arabi.model.Category;
import com.example.Arabi.repository.CategoryRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements  CategoryService{
    private final CategoryRepository categoryRepository;
    @Override
    public List<Category> getCategories(){
        return categoryRepository.findAll();
    }

}
