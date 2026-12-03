package com.example.employee.service;

import com.example.employee.entity.Employee;
import java.math.BigDecimal;
import java.util.List;

public interface EmployeeService {
    Employee add(Employee employee);
    List<Employee> getAll();
    Employee getById(Long empNo);
    Employee update(Long empNo, Employee employee);
    void delete(Long empNo);
    List<Employee> findByPrefix(String letter);
    List<Employee> findByExperience(int years);
    List<Employee> findByMinimumSalary(BigDecimal minSalary);
}
