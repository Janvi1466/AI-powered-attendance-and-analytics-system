import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

class Analytics:
    ATTENDANCE_FILE = "data/attendance.csv"
    
    def __init__(self):
        self.attendance = pd.read_csv(self.ATTENDANCE_FILE)
    
    def attendance_percentage(self):
        attendance = pd.read_csv(self.ATTENDANCE_FILE)
        total_classes = attendance.groupby("student_id").size()
        present_classes = attendance[attendance["status"].str.strip() == "Present"].groupby("student_id").size()
        present_classes = present_classes.reindex(total_classes.index, fill_value=0)
        percentage = (present_classes/ total_classes)*100
        
        print(percentage)
        
    def low_attendance(self):
        attendance = pd.read_csv(self.ATTENDANCE_FILE)
        total = attendance.groupby("student_id").size()
        present = attendance[attendance["status"] == "Present"] \
            .groupby("student_id").size()
        percentage = (present/total)*100
        percentage = percentage.fillna(0)
        low = percentage[percentage < 75]
        print(low)
        
    def most_regular_students(self):
        attendance = pd.read_csv(self.ATTENDANCE_FILE)
        total = attendance.groupby("student_id").size()
        present = attendance[attendance["status"] == "Present"] \
            .groupby("student_id").size()
        percentage = (present/total)*100
        percentage = percentage.fillna(0)
        print(percentage.sort_values(ascending=False))
        
    def monthly_report(self):
        attendance = pd.read_csv(self.ATTENDANCE_FILE)
        attendance["month"] = pd.to_datetime(attendance["date"]).dt.month_name()
        monthly = attendance.groupby("month")["status"].count()
        print("\nMonthly Attendance Report")
        print(monthly)
    
    def attendance_bar_chart(self):
        attendance = pd.read_csv(self.ATTENDANCE_FILE)
        total = attendance.groupby("student_id").size()
        present = attendance[attendance["status"] == "Present"] \
            .groupby("student_id").size()
        percentage = (present/total)*100
        percentage = percentage.fillna(0)
        percentage.plot(kind="bar")
        plt.title("Attendance Percentage")
        plt.xlabel("Student ID")
        plt.ylabel("Percentage")
        plt.show()
        
    def present_vs_absent(self):
        attendance = pd.read_csv(self.ATTENDANCE_FILE)
        
        attendance["status"].value_counts().plot(kind="pie",autopct="%1.1f%%")
        
        plt.title("Present vs Absent")
        plt.show()
        
    def attendance_heatmap(self):
        attendance = pd.read_csv(self.ATTENDANCE_FILE)
        table = pd.crosstab(attendance["student_id"], attendance["status"])
        sns.heatmap(table, annot=True, cmap="Blues", fmt="d")
        plt.title("Attendance Heatmap")
        plt.show()
        