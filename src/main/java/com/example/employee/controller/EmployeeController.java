package com.example.employee.controller;

import com.example.employee.entity.Employee;
import com.example.employee.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {
    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Employee> add(@Valid @RequestBody Employee employee) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.add(employee));
    }

    @GetMapping
    public ResponseEntity<List<Employee>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{empNo}")
    public ResponseEntity<Employee> getById(@PathVariable Long empNo) {
        return ResponseEntity.ok(service.getById(empNo));
    }

    @PutMapping("/{empNo}")
    public ResponseEntity<Employee> update(@PathVariable Long empNo,
                                           @Valid @RequestBody Employee employee) {
        return ResponseEntity.ok(service.update(empNo, employee));
    }

    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> delete(@PathVariable Long empNo) {
        service.delete(empNo);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/prefix")
    public ResponseEntity<List<Employee>> prefix(@RequestParam String letter) {
        return ResponseEntity.ok(service.findByPrefix(letter));
    }

    @GetMapping("/reports/experience")
    public ResponseEntity<List<Employee>> experience(@RequestParam int years) {
        return ResponseEntity.ok(service.findByExperience(years));
    }

    @GetMapping("/reports/salary")
    public ResponseEntity<List<Employee>> salary(@RequestParam BigDecimal minSalary) {
        return ResponseEntity.ok(service.findByMinimumSalary(minSalary));
    }
}
