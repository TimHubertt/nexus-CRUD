Nexus – Employee Management System  

A corporate-grade full-stack application built using **Spring Boot (Backend)** and **React (Frontend)**, designed to demonstrate robust **CRUD operations**, clean UI, reusable components, and modern development practices.

It also has a wide range of UI components which can be explored.

This project is part of a professional full-stack demonstration and showcases real-world architecture, validation, API communication, and UI/UX structure.

---

Project Structure  

Magnus/
│── jala/ # Spring Boot Backend
│── magnus-frontend/ # React Frontend
│── README.md
│── .gitignore

yaml
Copy code

---

**Features Overview**  

**Backend (Spring Boot)**
- REST API for full CRUD operations  
- Employee entity with validation  
- Global exception handling  
- Modular Service–Repository architecture  
- JPA + Hibernate ORM  
- CORS enabled for frontend communication  
- DTO-friendly structure  
- Clean logging & error messages  

---

**Frontend (React)**
- Modern & responsive interface  
- Sidebar with hamburger toggle  
- Smooth UI transitions  
- Add / View / Edit / Delete employees  
- Search, filter & pagination  
- Full form validation (live + on-blur)  
- Email domain suggestions  
- DOB validation with custom logic  
- Modular pages & component-based architecture  

---

**Tech Stack**  

 Frontend
- React  
- Bootstrap 5  
- Axios  
- React Router DOM
- Custom CSS

Backend
- Java 17+  
- Spring Boot  
- Spring Web  
- Spring Data JPA  
- Hibernate  
- Maven  

---

 Running the Application  

1️. Start Backend (Spring Boot)
cd jala
mvn clean spring-boot:run


Backend runs on:  
 `http://localhost:8080`

---

2. Start Frontend (React)  
cd magnus-frontend
npm install
npm run dev



Frontend runs on:  
 Usually `http://localhost:5173`

---

 REST API Endpoints (Employee)

| Method | Endpoint            | Description           |
|--------|---------------------|-----------------------|
| GET    | /api/employees      | Fetch all employees   |
| GET    | /api/employees/{id} | Fetch employee by ID  |
| POST   | /api/employees      | Add new employee      |
| PUT    | /api/employees/{id} | Update employee       |
| DELETE | /api/employees/{id} | Delete employee       |

---

 Frontend UI Features  
 Add Employee Form
  - Validations: name, email, mobile, DOB, address, gender, country, city, skills  
  - Auto email suggestions  
  - Live error removal
  - Toasts

Employee List
  - Pagination  
  - Search  
  - Filters  
  - Sorting  
  - Edit/Delete options  

Sidebar Navigation 
  - Smooth slide  
  - UI Components section with collapsible menu  

Reusable Components
  - Navbar  
  - Sidebar  
  - Form  
  - Table  

---

 Build Instructions  

 **Frontend (Production Build)**
npm run build



**Backend (Jar Build)**
mvn clean package

