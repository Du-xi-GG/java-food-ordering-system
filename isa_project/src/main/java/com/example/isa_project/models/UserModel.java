package com.example.isa_project.models;


import com.example.isa_project.validator.ContactNumberConstraint;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserModel {
    private int user_id;
    @NotBlank
    private String firstName;
    private String lastName;
    @Email
    private String email;
    private String address;
    @ContactNumberConstraint
    private String contactNumber;
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;
}
