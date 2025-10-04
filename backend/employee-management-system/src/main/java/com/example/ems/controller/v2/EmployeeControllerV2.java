package com.example.ems.controller.v2;

import com.example.ems.dto.EmployeeDTO;
import com.example.ems.dto.EmployeeSummaryDTO;
import com.example.ems.entity.Employee;
import com.example.ems.service.EmployeeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v2/employees")
@Tag(name = "Employees v2")
public class EmployeeControllerV2 {

    private final EmployeeService employeeService;

    public EmployeeControllerV2(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @Operation(summary = "Get paged employees (DTO summary)")
    @GetMapping
    public Page<EmployeeSummaryDTO> getAll(Pageable pageable) {
        Page<Employee> page = employeeService.getEmployees(pageable);
        return page.map(e -> new EmployeeSummaryDTO(e.getId(), e.getName(), e.getDepartment() != null ? e.getDepartment().getName() : null));
    }

    @Operation(summary = "Create new employee (v2)")
    @PostMapping
    public ResponseEntity<Employee> create(@Valid @RequestBody EmployeeDTO dto) {
        Employee saved = employeeService.create(dto);
        return ResponseEntity.status(201).body(saved);
    }
}
