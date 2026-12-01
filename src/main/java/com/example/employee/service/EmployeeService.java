package com.example.employee.service;

import com.example.employee.dto.EmployeeDTO;

import java.math.BigDecimal;
import java.util.List;

/**
 * Layer 2 - Business logic contract.
 */
public interface EmployeeService {

    EmployeeDTO addEmployee(EmployeeDTO dto);

    List<EmployeeDTO> getAllEmployees();

    EmployeeDTO getEmployeeById(Integer empNo);

    EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO dto);

    void deleteEmployee(Integer empNo);

    List<EmployeeDTO> searchByPrefix(String letter);

    List<EmployeeDTO> findByExperience(int years);

    List<EmployeeDTO> findBySalary(BigDecimal minSalary);
}
