package com.example.employee.controller;

import com.example.employee.dto.EmployeeDTO;
import com.example.employee.service.EmployeeService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

/**
 * Layer 1 - Presentation layer: REST endpoints under /api/v1/employees.
 */
@RestController
@RequestMapping("/api/v1/employees")
@Validated
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    // ---------------- CRUD ----------------

    @PostMapping
    public ResponseEntity<EmployeeDTO> add(@Valid @RequestBody EmployeeDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.addEmployee(dto));
    }

    @GetMapping
    public ResponseEntity<List<EmployeeDTO>> getAll() {
        return ResponseEntity.ok(service.getAllEmployees());
    }

    @GetMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> getById(@PathVariable Integer empNo) {
        return ResponseEntity.ok(service.getEmployeeById(empNo));
    }

    @PutMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> update(@PathVariable Integer empNo,
                                              @Valid @RequestBody EmployeeDTO dto) {
        return ResponseEntity.ok(service.updateEmployee(empNo, dto));
    }

    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> delete(@PathVariable Integer empNo) {
        service.deleteEmployee(empNo);
        return ResponseEntity.noContent().build();
    }

    // ---------------- Reports ----------------

    @GetMapping("/reports/prefix")
    public ResponseEntity<List<EmployeeDTO>> prefix(
            @RequestParam @NotBlank(message = "letter must not be blank") String letter) {
        return ResponseEntity.ok(service.searchByPrefix(letter));
    }

    @GetMapping("/reports/experience")
    public ResponseEntity<List<EmployeeDTO>> experience(
            @RequestParam @Min(value = 0, message = "years must be 0 or more") int years) {
        return ResponseEntity.ok(service.findByExperience(years));
    }

    @GetMapping("/reports/salary")
    public ResponseEntity<List<EmployeeDTO>> salary(
            @RequestParam @DecimalMin(value = "0.00", message = "minSalary must be 0 or more") BigDecimal minSalary) {
        return ResponseEntity.ok(service.findBySalary(minSalary));
    }
}
