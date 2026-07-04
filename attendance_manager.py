from student import *
import pandas as pd
from datetime import datetime
import os

attendance_df = pd.DataFrame(
    columns=["student_id", "name", "date", "time", "status"]
)

attendance_df.to_csv("data/attendance.csv", index=False)

students = pd.read_csv("data/students.csv")
FILE_PATH = "data/attendance.csv"

class AttendanceManager:
    FILE_PATH = "data/attendance.csv"
    def __init__(self):
        pass
    
    def mark_attendance(self):
        attendance = pd.read_csv(self.FILE_PATH)
        student_id = input("Enter Student ID: ").strip()

        try:
            student_id = int(student_id)
        except ValueError:
            print("Invalid Student ID.")
            return

        student = students[students["student_id"] == student_id]

        if student.empty:
            print("Student not found.")
            return

        status = input("Present or Absent: ").strip().capitalize()

        if status not in ["Present", "Absent"]:
            print("Invalid status.")
            return

        date = datetime.now().strftime("%Y-%m-%d")
        time = datetime.now().strftime("%H:%M:%S")
        
        new_record = {
            "student_id": student_id,
            "name": student.iloc[0]["name"],
            "date": date,
            "time": time,
            "status": status
        }
        attendance.loc[len(attendance)] = new_record

        attendance.to_csv(self.FILE_PATH, index=False)

        print("Attendance Saved Successfully!")
        
        
    def view_today_attendance(self):
        attendance = pd.read_csv(self.FILE_PATH)
        today = datetime.now().strftime("%Y-%m-%d")
        today_attendance = attendance[attendance["date"] == today]
        print(today_attendance)  
        
    def attendance_by_student(self):
        student_id = input("Enter Student ID: ")
        attendance = pd.read_csv(self.FILE_PATH)
        student = attendance[attendance["student_id"] == int(student_id)]
        print(student)
        
    def attendance_by_date(self):
        date = input("Enter date (DD-MM-YYYY): ")
        attendance = pd.read_csv(self.FILE_PATH)
        result = attendance[attendance["date"] == date]
        print(result)
        
        
attendance = AttendanceManager()
attendance.mark_attendance()
attendance.view_today_attendance()
attendance.attendance_by_student()
attendance.attendance_by_date()