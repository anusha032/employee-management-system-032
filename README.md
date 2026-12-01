# Employee Management System

Spring Boot 3 REST API + MySQL (Spring Data JPA) with a Bootstrap 5 / Vanilla JS frontend.

## Architecture (4 layers)

```
Browser (Bootstrap + fetch)
   -> EmployeeController   (Layer 1: REST, /api/v1/employees)
   -> EmployeeService      (Layer 2: business rules, cutoff-date calc)
   -> EmployeeRepository   (Layer 3: Spring Data JPA, Employee entity)
   -> MySQL table Employee (Layer 4)
```

```
src/main/java/com/example/employee
  controller/  EmployeeController
  service/     EmployeeService, EmployeeServiceImpl
  repository/  EmployeeRepository
  model/       Employee (@Entity)
  dto/         EmployeeDTO
  exception/   GlobalExceptionHandler, ResourceNotFoundException
src/main/resources
  application.properties
  static/      index.html, css/style.css, js/app.js
```

`Empno` is `INT` in SQL, so `Integer` is used for the ID in Entity, DTO, Repository and Service.

## Prerequisites

- JDK 17+
- Maven 3.9+
- MySQL 8+ running locally

## Setup & Run

1. Start MySQL. The database `employee_db` is created automatically (`createDatabaseIfNotExist=true`), and the table is created by Hibernate (`ddl-auto=update`).
2. Set credentials (defaults: `root` / `root`) via environment variables, or edit `application.properties`:
   ```bash
   export DB_USERNAME=root
   export DB_PASSWORD=your_password
   # optional: export DB_URL=jdbc:mysql://localhost:3306/employee_db?...
   ```
3. Run:
   ```bash
   mvn spring-boot:run
   ```
4. Open <http://localhost:8080>.

### Equivalent MySQL schema

```sql
CREATE TABLE Employee (
  Empno   INT AUTO_INCREMENT PRIMARY KEY,
  EmpName VARCHAR(100) NOT NULL,
  DoJ     DATE NOT NULL,
  Gender  VARCHAR(10) NOT NULL,
  Bsalary DECIMAL(10,2) NOT NULL
);
```

## API Endpoints

| Operation | Method | Path | Input | Output | Status |
|---|---|---|---|---|---|
| EmpAdd | POST | `/api/v1/employees` | Body: EmployeeDTO | EmployeeDTO | 201 |
| EmpDisplay | GET | `/api/v1/employees` | - | List&lt;EmployeeDTO&gt; | 200 |
| EmpGetById | GET | `/api/v1/employees/{empNo}` | Path: empNo | EmployeeDTO | 200 / 404 |
| EmpUpdate | PUT | `/api/v1/employees/{empNo}` | Path + Body | EmployeeDTO | 200 / 400 / 404 |
| EmpDelete | DELETE | `/api/v1/employees/{empNo}` | Path: empNo | - | 204 / 404 |
| Report: Prefix | GET | `/api/v1/employees/reports/prefix?letter=A` | letter | List&lt;EmployeeDTO&gt; | 200 |
| Report: Experience | GET | `/api/v1/employees/reports/experience?years=5` | years | List&lt;EmployeeDTO&gt; | 200 |
| Report: Salary | GET | `/api/v1/employees/reports/salary?minSalary=50000` | minSalary | List&lt;EmployeeDTO&gt; | 200 |

### Sample payload

```json
{
  "empName": "Asha Rao",
  "doj": "2020-06-15",
  "gender": "Female",
  "bsalary": 55000.00
}
```

### Error response (400 / 404)

```json
{
  "timestamp": "2026-12-01T09:50:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "fieldErrors": { "bsalary": "Basic salary must be greater than 0" }
}
```

### Quick curl tests

```bash
curl -i -X POST localhost:8080/api/v1/employees -H "Content-Type: application/json" \
  -d '{"empName":"Asha Rao","doj":"2020-06-15","gender":"Female","bsalary":55000}'
curl -i localhost:8080/api/v1/employees
curl -i "localhost:8080/api/v1/employees/reports/prefix?letter=a"
curl -i "localhost:8080/api/v1/employees/reports/experience?years=5"
curl -i "localhost:8080/api/v1/employees/reports/salary?minSalary=50000"
curl -i -X DELETE localhost:8080/api/v1/employees/1
```

## API Setup & Testing

Base URL: `http://localhost:8080/api/v1/employees` (start the app first).

Ready-made requests are included in `docs/`:

- `docs/postman_collection.json` - in Postman: **Import** -> choose the file. The `baseUrl` variable is preset.
- `docs/api-requests.http` - open in VS Code (REST Client extension) or IntelliJ and click "Send Request".

Swagger UI (interactive API docs and "Try it out"): <http://localhost:8080/swagger-ui.html>
OpenAPI JSON: <http://localhost:8080/v3/api-docs>

Suggested test order for screenshots: add two employees, list all, get by id, update, run the three reports, trigger the 400 validation case, the 404 case, then delete (204).

## Validation

| Rule | Client (app.js / HTML) | Server |
|---|---|---|
| Name not blank | required + trim check | `@NotBlank`, service check |
| DoJ not in future | `max=today` + check | `@PastOrPresent`, service check |
| Gender required | select required | `@NotBlank`, `@Pattern` |
| Salary > 0 | `min=0.01` + check | `@DecimalMin(inclusive=false)`, service check |
| Report params | numeric checks | `@Min`, `@DecimalMin`, `@NotBlank` -> 400 JSON |

## Screenshots

Add screenshots of the running UI, the MySQL `Employee` table, and report outputs under `docs/screenshots/` and link them here.

## Suggested Git workflow

```bash
git init
git add .
git commit -m "feat: project skeleton, entity, repository"
# commit each layer / feature separately for a meaningful history
```
