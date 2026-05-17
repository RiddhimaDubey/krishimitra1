package com.example.krishi.demo.dto;

import com.example.krishi.demo.entity.UserRole;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserDto {
    private Long id;
    private String email;
    private String name;
    private String village;
    private String phone;
    private UserRole role;
}
