package com.example.Arabi.service;

import com.example.Arabi.model.User;

public interface UserService {
    User createUser(User user);
    User login(String email,String password);

}
