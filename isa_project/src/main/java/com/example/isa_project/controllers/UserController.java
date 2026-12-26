package com.example.isa_project.controllers;


import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import com.example.isa_project.entities.User;
import com.example.isa_project.mappers.UserMapper;
import com.example.isa_project.models.UserModel;
import com.example.isa_project.models.UserPageModel;
import com.example.isa_project.repositories.IUserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("user")
@RequiredArgsConstructor
@CrossOrigin
public class UserController {
    private final IUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @CrossOrigin("*")
    @GetMapping("get-first-name")
    public String getFirstName(){return "Dusan";}

    //vraca sve korisnike iz baze
    @GetMapping("get-user-list")
    public List<UserModel> getUserList() {return UserMapper.toModelList(userRepository.findAll());}

    //po toj listi uzmi sve korisnike, toModelPagedList pretvara entity object u model
    @GetMapping("get-page-list")
    public UserPageModel getUserPageList(Integer pageNumber, Integer pageSize) {
        return UserMapper.toModelPagedList(userRepository.findAll(PageRequest.of(pageNumber, pageSize)));
    }

    @PostMapping("create-user")
    public Boolean createUser(String firstName, String lastName) {return true; }

    @PostMapping("create-user-body")
    public ResponseEntity<?> createUserBody(@RequestBody @Valid UserModel userModel, BindingResult result) {
        if(result.hasErrors() || userModel.getPassword() == null || userModel.getPassword().isBlank()
                || userRepository.findByEmail(userModel.getEmail()).isPresent()){
            return new ResponseEntity<>("Neuspesno registrovan!", HttpStatus.BAD_REQUEST);
        }

        var entity = UserMapper.toEntity(userModel);
        entity.setPassword(passwordEncoder.encode(userModel.getPassword()));
        userRepository.save(entity);

        return new ResponseEntity<UserModel>(userModel, HttpStatus.CREATED);
    }

    // svoji podaci: korisnik se cita iz tokena, ne iz URL-a
    @GetMapping("me")
    public UserModel getMe(@AuthenticationPrincipal User user) {
        return UserMapper.toModel(user);
    }

    @PutMapping("me")
    public ResponseEntity<?> updateMe(
            @AuthenticationPrincipal User user,
            @RequestBody @Valid UserModel userModel,
            BindingResult result
    )
    {
        var existing = userRepository.findByEmail(userModel.getEmail());
        if(existing.isPresent() && !existing.get().getUser_id().equals(user.getUser_id())){
            return new ResponseEntity<>("Email je zauzet!", HttpStatus.BAD_REQUEST);
        }

        return updateUser(user.getUser_id(), userModel, result);
    }

    @PutMapping("update-user/{id}")
    public ResponseEntity<?> updateUser(
            @PathVariable Integer id,
            @RequestBody @Valid UserModel userModel,
            BindingResult result
    )
    {
        if(result.hasErrors()){
            return new ResponseEntity<>("Neuspesna izmena!", HttpStatus.BAD_REQUEST);
        }

        return userRepository.findById(id)
                .map(user -> {
                    user.setFirstName(userModel.getFirstName());
                    user.setLastName(userModel.getLastName());
                    user.setEmail(userModel.getEmail());
                    user.setAddress(userModel.getAddress());
                    user.setContactNumber(userModel.getContactNumber());
                    // lozinku ne diramo, forma je ne salje

                    return ResponseEntity.ok(UserMapper.toModel(userRepository.save(user)));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("delete-user/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Integer id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

}
