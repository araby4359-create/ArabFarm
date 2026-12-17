package com.example.Arabi.service;

import com.example.Arabi.model.Role;
import com.example.Arabi.model.User;
import com.example.Arabi.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements  UserService{
    private final UserRepository userRepository;
    @Override
    public User createUser(User user){
        user.setRole(Role.USER);
        return userRepository.save(user);
    }
    @Override
     public User login(String email, String password){
        Optional<User> found=userRepository.findByEmail(email);
        if (found.isEmpty()){
            return null;
        }
        User user=found.get();
        if (user.getPassword().equals(password)){
            return user;
        }
        return null;
    }




}
