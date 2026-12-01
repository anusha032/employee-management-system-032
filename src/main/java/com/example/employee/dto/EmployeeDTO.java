package com.example.employee.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Data Transfer Object exchanged as JSON with the frontend.
 * Keys: empNo, empName, doj, gender, bsalary.
 */
public class EmployeeDTO {

    private Integer empNo;

    @NotBlank(message = "Employee name must not be blank")
    @Size(max = 100, message = "Employee name must be at most 100 characters")
    private String empName;

    @NotNull(message = "Date of joining is required")
    @PastOrPresent(message = "Date of joining cannot be in the future")
    private LocalDate doj;

    @NotBlank(message = "Gender is required")
    @Pattern(regexp = "Male|Female|Other", message = "Gender must be Male, Female or Other")
    private String gender;

    @NotNull(message = "Basic salary is required")
    @DecimalMin(value = "0.00", inclusive = false, message = "Basic salary must be greater than 0")
    @Digits(integer = 8, fraction = 2, message = "Basic salary must have at most 8 integer digits and 2 decimals")
    private BigDecimal bsalary;

    public EmployeeDTO() {
    }

    public EmployeeDTO(Integer empNo, String empName, LocalDate doj, String gender, BigDecimal bsalary) {
        this.empNo = empNo;
        this.empName = empName;
        this.doj = doj;
        this.gender = gender;
        this.bsalary = bsalary;
    }

    public Integer getEmpNo() { return empNo; }
    public void setEmpNo(Integer empNo) { this.empNo = empNo; }

    public String getEmpName() { return empName; }
    public void setEmpName(String empName) { this.empName = empName; }

    public LocalDate getDoj() { return doj; }
    public void setDoj(LocalDate doj) { this.doj = doj; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public BigDecimal getBsalary() { return bsalary; }
    public void setBsalary(BigDecimal bsalary) { this.bsalary = bsalary; }
}
