package com.example.employee.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Swagger / OpenAPI documentation.
 * Swagger UI:  http://localhost:8080/swagger-ui.html
 * OpenAPI JSON: http://localhost:8080/v3/api-docs
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI employeeOpenApi() {
        return new OpenAPI().info(new Info()
                .title("Employee Management System API")
                .version("v1")
                .description("REST API for employee CRUD and reports (name prefix, years of service, minimum salary)."));
    }
}
