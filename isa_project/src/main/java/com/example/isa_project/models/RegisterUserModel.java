package com.example.isa_project.models;

import com.example.isa_project.validator.ContactNumberConstraint;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RegisterUserModel {
    @NotBlank
    @Email
    private String email;
    @NotBlank
    private String password;
    @NotBlank
    private String firstName;
    private String lastName;
    private String address;
    @ContactNumberConstraint
    private String contactNumber;
}
