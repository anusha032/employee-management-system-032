# 👨‍💼 Employee Management System

## 📌 Project Overview

An Employee Management System is a web-based application developed to manage employee information efficiently. The system allows users to add, view, update and delete employee details. It also provides different reports based on employee name, experience and salary.

The application provides a simple and user-friendly interface to maintain employee records and generate reports easily.

## ✨ Features

- Add new employee details.
- View all employee records.
- Update existing employee information.
- Delete employee records.
- Automatically generate employee numbers.
- Store employee name, date of joining, gender and basic salary.
- Search employees by name prefix.
- Filter employees by minimum years of service.
- Filter employees by minimum salary.
- Display employee reports.
- Responsive Bootstrap interface.
- Client-side and server-side validation.

## 🛠️ Technologies Used

- Java 17
- Spring Boot 3.5.7
- Spring Web
- Spring Data JPA
- Jakarta Bean Validation
- H2 Database
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Maven

## 📂 Project Modules

### 1. Employee Management

This module is used to maintain employee information.

The system manages the following details:

- Employee Number
- Employee Name
- Date of Joining
- Gender
- Basic Salary

Users can add, view, edit and delete employee information.

### 2. Employee Reports

This module helps users search and filter employee records.

**Name Prefix Report**
- Search employees using the first letter of their name.

**Experience Report**
- Filter employees based on minimum years of service.

**Salary Report**
- Filter employees based on minimum salary.

**Show All Employees**
- Display all employee records.

## 🗄️ Database Details

The application uses a file-based H2 database to store employee information.

- JDBC URL: `jdbc:h2:file:./data/employeedb`
- Username: `sa`
- Password: Leave blank

## 💻 How to Run the Project

1. Install JDK 17 or later and Maven.
2. Open the project in VS Code, IntelliJ IDEA or Eclipse.
3. Open the project folder in the terminal.
4. Run the following command:

```bash
mvn spring-boot:run
```

5. Open your browser.
6. Enter:

`http://localhost:8080`

The Employee Management System home page will be displayed.

## 🌐 Live Deployment

The Employee Management System is deployed using Render.

**Live Application:**

https://employee-management-system-032.onrender.com/

## 📸 Screenshots

### 1. Home Page

![Home Page](screenshots/home.png)

### 2. Employee Management

![Employee Management](screenshots/employee-management.png)

### 3. Employee Records

![Employee Records](screenshots/employee-records.png)

### 4. Employee Reports

![Employee Reports](screenshots/employee-reports.png)

### 5. Report Results

![Report Results](screenshots/report-results.png)

## 👩‍💻 Author

**Anusha Krishna Naik**

Department of Computer Science and Engineering

Alva's Institute of Engineering and Technology