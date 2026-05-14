package com.rst.tourist.dto;

import lombok.*;
import java.util.List;

@Data @AllArgsConstructor @NoArgsConstructor
public class UserDto {
    private Long id;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private String role;
    private String bio;
    private String avatarPath;
    private List<String> interests;
}
