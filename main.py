from student import *
from attendance_manager import *
from analytics import *

student = Student()
attendance = AttendanceManager()
analytics = Analytics()

while True:

    print("\n========== AI Powered Attendance System ==========")
    print("1. Add Student")
    print("2. View Students")
    print("3. Update Student")
    print("4. Delete Student")
    print("5. Mark Attendance")
    print("6. View Today's Attendance")
    print("7. Attendance Percentage")
    print("8. Low Attendance Students")
    print("9. Most Regular Students")
    print("10. Monthly Report")
    print("11. Attendance Bar chart")
    print("12. Present vs Absent")
    print("13. Attendance heatmap")
    print("14. Exit")

    choice = input("\nEnter your choice: ")

    if choice == "1":
        student.add_student()

    elif choice == "2":
        print(student.get_all_students())

    elif choice == "3":
        student_id = int(input("Enter Student ID you want to update: "))
        student.update_details(student_id)

    elif choice == "4":
        student.delete_student()

    elif choice == "5":
        attendance.mark_attendance()

    elif choice == "6":
        attendance.view_today_attendance()

    elif choice == "7":
        analytics.attendance_percentage()

    elif choice == "8":
        analytics.low_attendance()

    elif choice == "9":
        analytics.most_regular_students()

    elif choice == "10":
        analytics.monthly_report()
        
    elif choice == "11":
        analytics.attendance_bar_chart()
        
    elif choice == "12":
        analytics.present_vs_absent()
        
    elif choice == "13":
        analytics.attendance_heatmap()

    elif choice == "14":
        print("Thank you for using the system!")
        break

    else:
        print("Invalid Choice!")