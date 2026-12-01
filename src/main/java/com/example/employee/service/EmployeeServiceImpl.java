package com.example.employee.service;

import com.example.employee.dto.EmployeeDTO;
import com.example.employee.exception.ResourceNotFoundException;
import com.example.employee.model.Employee;
import com.example.employee.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Layer 2 - Business logic: validation rules, DTO mapping and report calculations.
 */
@Service
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeServiceImpl(EmployeeRepository repository) {
        this.repository = repository;
    }

    @Override
    public EmployeeDTO addEmployee(EmployeeDTO dto) {
        validateBusinessRules(dto);
        Employee employee = new Employee();
        copyToEntity(dto, employee);
        employee.setEmpNo(null); // always let the database generate the key
        return toDto(repository.save(employee));
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getAllEmployees() {
        return repository.findAll().stream().map(this::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeDTO getEmployeeById(Integer empNo) {
        return toDto(findOrThrow(empNo));
    }

    @Override
    public EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO dto) {
        validateBusinessRules(dto);
        Employee existing = findOrThrow(empNo);
        copyToEntity(dto, existing);
        return toDto(repository.save(existing));
    }

    @Override
    public void deleteEmployee(Integer empNo) {
        repository.delete(findOrThrow(empNo));
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> searchByPrefix(String letter) {
        return repository.findByEmpNameStartingWithIgnoreCase(letter.trim())
                .stream().map(this::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> findByExperience(int years) {
        // Employees with at least `years` of service joined on or before this date.
        LocalDate cutoffDate = LocalDate.now().minusYears(years);
        // findByDojBefore is strictly "before", so add one day to make the cutoff inclusive.
        return repository.findByDojBefore(cutoffDate.plusDays(1))
                .stream().map(this::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> findBySalary(BigDecimal minSalary) {
        return repository.findByBsalaryGreaterThanEqual(minSalary)
                .stream().map(this::toDto).toList();
    }

    // ---------- helpers ----------

    private Employee findOrThrow(Integer empNo) {
        return repository.findById(empNo)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with empNo " + empNo));
    }

    /** Service-level safety net: non-blank name, non-future DoJ, salary > 0. */
    private void validateBusinessRules(EmployeeDTO dto) {
        if (dto.getEmpName() == null || dto.getEmpName().isBlank()) {
            throw new IllegalArgumentException("Employee name must not be blank");
        }
        if (dto.getDoj() == null || dto.getDoj().isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Date of joining cannot be in the future");
        }
        if (dto.getBsalary() == null || dto.getBsalary().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Basic salary must be greater than 0");
        }
    }

    private void copyToEntity(EmployeeDTO dto, Employee entity) {
        entity.setEmpName(dto.getEmpName().trim());
        entity.setDoj(dto.getDoj());
        entity.setGender(dto.getGender());
        entity.setBsalary(dto.getBsalary());
    }

    private EmployeeDTO toDto(Employee e) {
        return new EmployeeDTO(e.getEmpNo(), e.getEmpName(), e.getDoj(), e.getGender(), e.getBsalary());
    }
}
