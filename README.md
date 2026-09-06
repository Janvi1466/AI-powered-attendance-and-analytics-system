# AttendAI — Smart Attendance & Analytics System

> **Smarter Attendance. Better Insights.**

AttendAI is a Python-based attendance management and analytics system designed to simplify student attendance tracking, management, and analysis. The project combines **Python, Object-Oriented Programming, Pandas, Matplotlib, Seaborn, HTML, CSS, and JavaScript** to provide both a functional backend and a modern dashboard-style frontend.

---

## 📌 Features

### 👨‍🎓 Student Management

* Add new students
* View registered students
* Update student information
* Delete student records
* Search students
* Store student information using CSV files

### 📅 Attendance Management

* Mark students as Present or Absent
* Record attendance by date
* View attendance records
* Search attendance records
* Calculate attendance percentages
* Identify students with low attendance

### 📊 Analytics & Visualization

* Overall attendance percentage
* Student-wise attendance analysis
* Monthly attendance reports
* Identify students below the 75% attendance threshold
* Identify highly regular students
* Attendance bar charts
* Attendance pie/doughnut charts
* Attendance trend visualization
* Attendance heatmap

### 🖥️ Modern Frontend

The project also includes a responsive web-based dashboard built using:

* HTML
* CSS
* JavaScript
* Chart.js
* Font Awesome

The frontend provides:

* Dashboard
* Student Management
* Attendance Management
* Analytics Dashboard
* Reports
* Settings
* Search functionality
* Add/Delete student interface
* Attendance status toggling
* CSV report export
* Dark mode
* Responsive design

---

## 🛠️ Technologies Used

| Technology                  | Purpose                       |
| --------------------------- | ----------------------------- |
| Python                      | Core application logic        |
| Object-Oriented Programming | Modular system design         |
| Pandas                      | Data processing and analytics |
| Matplotlib                  | Data visualization            |
| Seaborn                     | Statistical visualization     |
| CSV                         | Data storage                  |
| HTML                        | Frontend structure            |
| CSS                         | Frontend styling              |
| JavaScript                  | Frontend interactivity        |
| Chart.js                    | Interactive charts            |
| Font Awesome                | Icons                         |

---

## 📂 Project Structure

```text
AI-powered-attendance-and-analytics-system/
│
├── student.py
├── attendance_manager.py
├── analytics.py
├── main.py
│
├── students.csv
├── attendance.csv
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

## 🧩 System Modules

### 1. Student Management — `student.py`

Handles student-related operations such as:

* Creating student records
* Viewing students
* Updating student details
* Deleting student records

---

### 2. Attendance Management — `attendance_manager.py`

Responsible for:

* Recording attendance
* Reading attendance records
* Searching attendance
* Managing Present/Absent status
* Storing attendance in CSV format

---

### 3. Analytics — `analytics.py`

Uses **Pandas, Matplotlib, and Seaborn** to analyze attendance data.

It provides:

* Attendance percentage
* Students below 75%
* Regular students
* Monthly attendance
* Attendance visualizations
* Heatmaps and charts

---

### 4. Main Application — `main.py`

Acts as the entry point of the Python application and connects the different modules.

---

## 🎨 Frontend Dashboard

The project includes a modern dashboard called **AttendAI**.

The dashboard provides a visual interface for:

### Dashboard

Displays:

* Total students
* Present students
* Absent students
* Overall attendance
* Attendance trends
* Students requiring attention
* Recent attendance records

### Students

Provides an interface to:

* Search students
* Add students
* Delete students
* View student attendance
* View student status

### Attendance

Allows users to:

* Select a date
* Mark attendance
* Change Present/Absent status
* Mark all students present
* Save attendance

### Analytics

Displays:

* Overall attendance
* Average attendance
* Highest attendance
* Students below 75%
* Student-wise attendance charts
* Monthly attendance trends

### Reports

Allows users to:

* Select a date range
* Select students
* Generate reports
* Export attendance data as CSV

---

## 📈 Attendance Analysis

The system uses the following logic to analyze attendance:

```text
Attendance Percentage =
(Present Classes / Total Classes) × 100
```

Students with attendance below **75%** are identified as requiring attention.

The analytics module helps faculty quickly identify:

* Students with poor attendance
* Highly regular students
* Attendance trends
* Monthly attendance patterns

---

## 💾 Data Storage

The current Python application uses CSV files for lightweight data storage.

### `students.csv`

Stores student information such as:

```text
Student ID
Student Name
Course
Email
```

### `attendance.csv`

Stores attendance information such as:

```text
Student ID
Date
Status
```

This approach keeps the project simple and makes the stored data easy to inspect and modify.

---

## 📊 Example Dashboard

The dashboard provides a visual overview of attendance data through statistics, charts, tables, and student risk indicators.

> Add screenshots of your dashboard here once you have them.

For example:

```text
![AttendAI Dashboard](screenshots/dashboard.png)
```

You can later add screenshots of:

* Dashboard
* Students page
* Attendance page
* Analytics page

---

## 🔮 Future Improvements

Possible future enhancements include:

* Face recognition-based attendance
* Machine learning-based attendance prediction
* Automated low-attendance alerts
* Database integration using MySQL/PostgreSQL
* Python API integration with the frontend
* Faculty authentication
* Role-based access control
* Cloud deployment
* Automated email notifications
* Student performance prediction
* Mobile application

---

## 🎯 Learning Outcomes

This project helped demonstrate practical knowledge of:

* Python programming
* Object-Oriented Programming
* File handling
* CRUD operations
* Data processing using Pandas
* Data visualization
* Statistical analysis
* Frontend development
* JavaScript DOM manipulation
* Interactive dashboards
* Responsive web design
* Git and GitHub

---

## ⭐ Project Highlights

**Python + OOP** → Application logic
**Pandas** → Data processing
**Matplotlib & Seaborn** → Analytics & visualization
**HTML + CSS + JavaScript** → Frontend
**Chart.js** → Interactive charts
**CSV** → Lightweight data storage

---

