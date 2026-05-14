package com.rst.tourist.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data @AllArgsConstructor @NoArgsConstructor
public class RegisterRequest {
    @NotBlank public String username;
    @Email @NotBlank public String email;
    @NotBlank @Size(min = 6) public String password;
    public String firstName;
    public String lastName;
}
