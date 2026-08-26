# Student Management System

A simple **Student Management System** built using **Java Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript**.

## Features

* Add a new student
* View all students
* Store student details in MySQL
* REST API using Spring Boot
* Simple graphical frontend
* Frontend connected to backend using JavaScript Fetch API
* Automatic database table creation/update using Hibernate

## Technologies Used

### Backend

* Java 17
* Spring Boot
* Spring Web
* Spring Data JPA
* Hibernate
* Maven

### Database

* MySQL

### Frontend

* HTML
* CSS
* JavaScript

### Tools

* Git
* GitHub
* Postman
* VS Code

## Project Structure

```text
student_management/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/student_management/
│       │       ├── StudentManagementApplication.java
│       │       │
│       │       ├── controller/
│       │       │   └── StudentController.java
│       │       │
│       │       ├── entity/
│       │       │   └── Student.java
│       │       │
│       │       ├── repository/
│       │       │   └── StudentRepository.java
│       │       │
│       │       └── service/
│       │           └── StudentService.java
│       │
│       └── resources/
│           └── application.properties
│
├── index.html
├── style.css
├── script.js
├── pom.xml
├── mvnw
├── mvnw.cmd
├── .gitignore
└── README.md
```

## Database Configuration

Create the MySQL database:

```sql
CREATE DATABASE student_management_system;
```

The application connects to MySQL using Spring Data JPA.

**Important:** Database credentials are stored locally in `application.properties` and should not be uploaded to GitHub.

Example configuration:

```properties
spring.application.name=student_management

spring.datasource.url=jdbc:mysql://localhost:3306/student_management_system
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

## How to Run the Backend

Open the project folder in the terminal:

```powershell
cd student_management
```

Run Spring Boot:

```powershell
.\mvnw.cmd spring-boot:run
```

When the application starts successfully, you should see:

```text
Tomcat started on port 8080
```

Backend URL:

```text
http://localhost:8080
```

## REST API

### Get All Students

```http
GET http://localhost:8080/students
```

### Add Student

```http
POST http://localhost:8080/students
```

Request body:

```json
{
  "name": "Gopi",
  "age": 20,
  "course": "CSE"
}
```

## Frontend

Open `index.html` using VS Code Live Server.

The frontend communicates with the Spring Boot backend through:

```text
http://localhost:8080/students
```

The JavaScript uses the Fetch API to send and receive student data.

## MySQL Table

Hibernate automatically creates/updates the student table based on the `Student` entity.

The table contains:

| Column | Type    |
| ------ | ------- |
| id     | Integer |
| name   | String  |
| age    | Integer |
| course | String  |

To view the data:

```sql
USE student_management_system;

SELECT * FROM student;
```

## GitHub

This project can be version-controlled using Git and uploaded to GitHub.

Example:

```powershell
git add .
git commit -m "Add student management system"
git push
```

## Security

Do not commit sensitive information such as:

* MySQL passwords
* API keys
* Secret keys
* Personal credentials

Keep `application.properties` in `.gitignore` if it contains your local database password.

## Author

**Gopi Krishna**

B.Tech Computer Science Engineering Student

## License

This project is created for learning and educational purposes.
