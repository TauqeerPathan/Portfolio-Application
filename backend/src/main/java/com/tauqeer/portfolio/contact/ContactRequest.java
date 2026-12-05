package com.tauqeer.portfolio.contact;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @NotBlank(message = "Name is required")
        @Size(min = 2, max = 100) 
        String name,
        
        @Email(message = "Enter a valid email address")
        @NotBlank(message = "Email is required")
        @Size(max = 150) 
        String email,
        
        @Size(max = 180) 
        String subject,
        
        @NotBlank 
        @Size(min = 10, max = 5000) 
        String message
) {}
