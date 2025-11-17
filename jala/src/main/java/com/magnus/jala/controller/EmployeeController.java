package com.magnus.jala.controller;

import com.magnus.jala.model.Employee;
import com.magnus.jala.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController //@ResponseBody + Controller
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    @Autowired
    private EmployeeService service;

    //CREATE
    @PostMapping
    public ResponseEntity<Employee> addEmployee(@Valid @RequestBody Employee emp){
        Employee saved = service.addEmployee(emp);

        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

        //syntax - return new ResponseEntity<>(body, HttpStatus.OK);

    //READ ALL
    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {
        return ResponseEntity.ok(service.getAllEmployee());

        //ResponseEntity.ok() is a static helper method that returns a ResponseEntity
        // with status code 200 and the given body.
        // It’s equivalent to writing new ResponseEntity<>(body, HttpStatus.OK), but cleaner.
    }

    //READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable long id) {
        return ResponseEntity.ok(service.getEmployeeById(id));
    }

    //UPDATE BY ID
   @PutMapping("/{id}")
   public ResponseEntity<Employee> updateEmployee(@Valid @RequestBody Employee emp, @PathVariable long id){
        return ResponseEntity.ok(service.updateEmployee(id, emp));
   }

    //DELETE BY ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable long id) {
        service.deleteEmployee(id);
        return ResponseEntity.noContent().build();
    }
}
