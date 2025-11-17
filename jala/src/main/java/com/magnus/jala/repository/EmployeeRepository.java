package com.magnus.jala.repository;

import com.magnus.jala.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;



@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
//JpaRepository<Employee, Integer> tells Spring Data JPA: “manage Employee objects where the primary key type is Integer.”
}
