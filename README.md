# Employee Management System

A full-stack Employee Management System built with HTML5, Bootstrap 5, Vanilla JavaScript, Java Spring Boot REST API, Spring Data JPA, and file-based H2 database.

## Features
- Add, display, retrieve, update, and delete employees.
- Search employees by name prefix.
- Filter employees by minimum years of service.
- Filter employees by minimum salary.
- Client-side and server-side validation.
- Responsive Bootstrap interface.
- H2 database console.

## Technologies
- Java 17
- Spring Boot 3.5.7
- Spring Web
- Spring Data JPA
- Jakarta Bean Validation
- H2 Database
- HTML5, CSS3, Bootstrap 5, Vanilla JavaScript

## Run the project
1. Install JDK 17 or later and Maven.
2. Open this project folder in VS Code, IntelliJ IDEA, or a terminal.
3. Run:

   ```bash
   mvn spring-boot:run
   ```

4. Open the application: http://localhost:8080

## H2 database console
Open http://localhost:8080/h2-console and use:
- JDBC URL: `jdbc:h2:file:./data/employeedb`
- User Name: `sa`
- Password: leave blank

This project uses file-based H2, so database records remain after application restarts.

## REST API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/employees` | Add employee |
| GET | `/api/v1/employees` | List all employees |
| GET | `/api/v1/employees/{empNo}` | Get employee by ID |
| PUT | `/api/v1/employees/{empNo}` | Update employee |
| DELETE | `/api/v1/employees/{empNo}` | Delete employee |
| GET | `/api/v1/employees/reports/prefix?letter=A` | Search by name prefix |
| GET | `/api/v1/employees/reports/experience?years=3` | Filter by years of service |
| GET | `/api/v1/employees/reports/salary?minSalary=25000` | Filter by minimum salary |

## Employee JSON example

```json
{
  "empName": "Ananya Rao",
  "doj": "2022-06-15",
  "gender": "Female",
  "bsalary": 35000.00
}
```

## Project structure
- `controller`: REST API endpoints
- `service`: business logic
- `repository`: Spring Data JPA queries
- `entity`: Employee database entity
- `exception`: API error handling
- `static`: HTML, CSS, and JavaScript frontend

## Author
Add your name and USN here before submitting.
