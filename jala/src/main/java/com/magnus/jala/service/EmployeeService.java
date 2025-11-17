package com.magnus.jala.service;

import com.magnus.jala.model.Employee;
import com.magnus.jala.repository.EmployeeRepository;
import com.magnus.jala.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service // Spring manages this class and allows injection into controllers
public class EmployeeService {

    @Autowired
    private EmployeeRepository repo;

    // CREATE
    public Employee addEmployee(Employee emp) {
        return repo.save(emp);
    }

    // READ (all)
    public List<Employee> getAllEmployee() {
        return repo.findAll();
    }

    // READ (by ID)
    public Employee getEmployeeById(long id) {
        return repo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found with ID: " + id));
    }

    // UPDATE
    public Employee updateEmployee(long id, Employee emp) {
        Employee existing = repo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found with ID: " + id));

        // copy the fields to be updated
        existing.setFirstName(emp.getFirstName());
        existing.setLastName(emp.getLastName());
        existing.setEmail(emp.getEmail());
        existing.setMobile(emp.getMobile());
        existing.setDob(emp.getDob());
        existing.setGender(emp.getGender());
        existing.setAddress(emp.getAddress());
        existing.setCountry(emp.getCountry());
        existing.setCity(emp.getCity());
        existing.setSkills(emp.getSkills());

        return repo.save(existing);
    }

    // DELETE
    public void deleteEmployee(long id) {
       if(!repo.existsById(id)){
           throw new ResourceNotFoundException("Employee not found with ID" + id);
       }
       repo.deleteById(id);
    }
}
