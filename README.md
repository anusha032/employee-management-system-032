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
- Search employees based on name prefix.
- Filter employees based on minimum experience.
- Filter employees based on minimum salary.
- Display employee reports.
- Show all employee records.
- Clear employee input fields.
- User-friendly and responsive interface.

## 🛠️ Technologies Used

- Java
- Spring Boot
- HTML
- CSS
- JavaScript
- Bootstrap
- MySQL
- Spring Data JPA
- Maven
- Eclipse IDE / Spring Tool Suite

## 📂 Project Modules

### 1. Employee Management

The Employee Management module is used to maintain employee information.

The system provides the following details:

- Employee Number
- Employee Name
- Date of Joining
- Gender
- Basic Salary

Users can add new employees, view employee records, edit existing details and delete employee information.

### 2. Employee Reports

The Employee Reports module helps users search and filter employee records.

It contains three types of reports:

**Name Prefix Report**
- Search employees using the first letter of their name.

**Experience Report**
- Filter employees based on minimum years of experience.

**Salary Report**
- Filter employees based on minimum salary.

Users can also display all employee records.

## 🗄️ Database Details

The system maintains employee information in a database.

### Employee Table

| Field Name | Description |
|---|---|
| Emp No | Unique employee identification number |
| Employee Name | Name of the employee |
| Date of Joining | Employee joining date |
| Gender | Employee gender |
| Basic Salary | Employee basic salary |

## ✅ Validation

- Employee name should accept only alphabetic characters.
- Employee details should be entered correctly.
- Required fields should not be empty.
- Salary should be a valid numeric value.
- Date of joining should be selected correctly.

## 💻 How to Run the Project

1. Clone or download the project repository.
2. Open the project in Eclipse IDE or Spring Tool Suite.
3. Configure the MySQL database.
4. Update database username and password in the `application.properties` file.
5. Build the project using Maven.
6. Run the Spring Boot application.
7. Open your browser.
8. Enter the following URL:

   `http://localhost:8080`

9. The Employee Management System home page will be displayed.

## 🌐 Live Deployment

The Employee Management System is deployed using Render.

**Live Application Link:**

https://employee-management-system-032.onrender.com/

Click below to access the deployed application:

[🚀 Open Employee Management System](https://employee-management-system-032.onrender.com/)

## 📸 Screenshots

### 1. Home Page

The home page provides two main options: Employee Management and Employee Reports.

![Home Page](screenshots/home.png)

### 2. Employee Management

This page allows users to add new employee details and manage employee information.

![Employee Management](screenshots/employee-management.png)

### 3. Employee Records

This page displays all employee records, including employee number, name, date of joining, gender and basic salary. Users can edit or delete employee records.

![Employee Records](screenshots/employee-records.png)

### 4. Employee Reports

This page provides different report options, including Name Prefix Report, Experience Report and Salary Report.

![Employee Reports](screenshots/employee-reports.png)

### 5. Report Results

The filtered employee information is displayed in a table based on the selected search criteria.

![Report Results](screenshots/report-results.png)

## 👩‍💻 Author

**Anusha Krishna Naik**

Department of Computer Science and Engineering

Alva's Institute of Engineering and Technology
