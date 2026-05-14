package com.rst.tourist.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data @AllArgsConstructor @NoArgsConstructor
public class LoginRequest {
    @NotBlank public String username;
    @NotBlank public String password;
}
