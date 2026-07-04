import pandas as pd

students_df = pd.DataFrame(
    columns=["student_id", "name", "department"]
)

attendance_df = pd.DataFrame(
    columns=["student_id", "name", "date", "time", "status"]
)

students_df.to_csv("data/students.csv", index=False)
attendance_df.to_csv("data/attendance.csv", index=False)

class Student:
    def __init__(self, student_id, name, department):
        self.student_id = student_id
        self.name = name
        self.department = department
        
        self.save_to_csv()
        
    def save_to_csv(self):
        student_data = {"Student_id": self.student_id, "name":self.name, "department":self.department}
        
        df = pd.DataFrame([student_data])
        
        df.to_csv("data/students.csv",mode="a",header=False,index=False)
        
        
    def get_details(self):
        print(f"Student ID: {self.student_id}\t Name: {self.name}\t Department: {self.department}")
        
    def update_details(self, new_name = None, new_department = None):
        if new_name is not None:
            if new_name.strip() == "":
                raise ValueError("Name cannot be empty.")
            self.name = new_name
            
        if new_department is not None:
            if new_department.strip() == "":
                raise ValueError("Department cannot be empty.")
            self.department = new_department
            
        print("Student details updated successfully.")
        
        
    def delete_student(self, student_id):
        df = pd.read_csv("data/students.csv")
        
        if student_id not in df["student_id"].values:
            print('Student not found.')
            return
        df = df[df["student_id"] != student_id]
        
        df.to_csv("data/students.csv", index= False)
        print(f"Student with ID {student_id} deleted successfully.") 
        
    def get_all_students():
        df = pd.read_csv("data/students.csv")
        return df
        
        
s1 = Student(1234, "Janvi", "AIDS")
s2 = Student(6789, "yojan", "AIDS")

s3 = Student.get_all_students()
print(s3)