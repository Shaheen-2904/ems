package com.example.ems.dto;

public class EmployeeSummaryDTO {
    private Long id;
    private String name;
    private String cityOrDepartment; // example field

    public EmployeeSummaryDTO(Long id, String name, String cityOrDepartment) {
        this.id = id;
        this.name = name;
        this.cityOrDepartment = cityOrDepartment;
    }

    // getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCityOrDepartment() { return cityOrDepartment; }
}
