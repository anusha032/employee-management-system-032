package com.example.employee.repository;

import com.example.employee.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Layer 3 - Spring Data JPA repository. ID type is Integer to match Empno INT.
 */
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

    List<Employee> findByEmpNameStartingWithIgnoreCase(String letter);

    List<Employee> findByDojBefore(LocalDate cutoffDate);

    List<Employee> findByBsalaryGreaterThanEqual(BigDecimal salary);
}
