package com.magnus.jala.model;


import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;



@Entity //tells Hibernate that this is a table
@Table(name = "employees") //table is named as employees
@Data //tells lombok to generate getters and setters
@AllArgsConstructor
@NoArgsConstructor
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "First name is required") //it validates against null, "", "  " entries
    @Column(length = 50)
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Column(length = 50)
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Enter a valid email")
    private String email;

    @NotBlank
    @Pattern(regexp = "^[0-9]{10}$", message = "Mobile number must be 10 digits")
    private String mobile;


    private String dob;

    private String gender;

    @NotBlank(message = "Address cannot be empty")
    private String address;
    private String country;
    private String city;
    private String skills;







}


