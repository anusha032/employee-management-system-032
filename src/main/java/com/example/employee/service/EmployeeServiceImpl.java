package com.example.employee.service;

import com.example.employee.entity.Employee;
import com.example.employee.exception.ResourceNotFoundException;
import com.example.employee.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {
    private final EmployeeRepository repository;

    public EmployeeServiceImpl(EmployeeRepository repository) {
        this.repository = repository;
    }

    @Override
    public Employee add(Employee employee) {
        employee.setEmpNo(null);
        return repository.save(employee);
    }

    @Override
    public List<Employee> getAll() {
        return repository.findAll();
    }

    @Override
    public Employee getById(Long empNo) {
        return repository.findById(empNo)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with ID: " + empNo));
    }

    @Override
    public Employee update(Long empNo, Employee details) {
        Employee employee = getById(empNo);
        employee.setEmpName(details.getEmpName());
        employee.setDoj(details.getDoj());
        employee.setGender(details.getGender());
        employee.setBsalary(details.getBsalary());
        return repository.save(employee);
    }

    @Override
    public void delete(Long empNo) {
        Employee employee = getById(empNo);
        repository.delete(employee);
    }

    @Override
    public List<Employee> findByPrefix(String letter) {
        if (letter == null || letter.isBlank()) {
            throw new IllegalArgumentException("Prefix letter is required");
        }
        return repository.findByEmpNameStartingWithIgnoreCase(letter.trim());
    }

    @Override
    public List<Employee> findByExperience(int years) {
        if (years < 0 || years > 80) {
            throw new IllegalArgumentException("Experience years must be between 0 and 80");
        }
        LocalDate cutoffDate = LocalDate.now().minusYears(years);
        return repository.findByDojBefore(cutoffDate);
    }

    @Override
    public List<Employee> findByMinimumSalary(BigDecimal minSalary) {
        if (minSalary == null || minSalary.signum() <= 0) {
            throw new IllegalArgumentException("Minimum salary must be greater than zero");
        }
        return repository.findByBsalaryGreaterThanEqual(minSalary);
    }
}
