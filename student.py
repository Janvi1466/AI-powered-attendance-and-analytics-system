import pandas as pd
import os 

class Student:
    FILE_PATH = "data/students.csv"
    def __init__(self):
        if not os.path.exists(self.FILE_PATH):

            df = pd.DataFrame(columns=[
                "student_id",
                "name",
                "department"
            ])

            df.to_csv(self.FILE_PATH, index=False)
    
    def add_student(self):
        self.student_id = int(input("Enter Student ID: "))
        self.name = input("Enter Student name: ")
        self.department = input("Enter Department: ")
        
        self.save_to_csv()
        print("Student added successfully!!")
        
    def save_to_csv(self):
        student_data = {"student_id": self.student_id, "name":self.name, "department":self.department}
        
        df = pd.DataFrame([student_data])
        
        df.to_csv("data/students.csv",mode="a",header=False,index=False)
        
        
    def get_details(self):
        print(f"Student ID: {self.student_id}\t Name: {self.name}\t Department: {self.department}")
        
    def update_details(self, student_id):
        df = pd.read_csv("data/students.csv")

        if student_id not in df["student_id"].values:
            print("Student not found.")
            return
        
        new_name = input("Enter new name (leave blank to keep same): ").strip()
        new_department = input("Enter new department (leave blank to keep same): ").strip()
        
        if new_name != "":
            df.loc[df["student_id"] == student_id, "name"] = new_name
            
        if new_department != "":
            df.loc[df["student_id"] == student_id, "department"] = new_department
            
        df.to_csv("data/students.csv", index=False)
        print("Student updated successfully!")
        
        
    def delete_student(self):
        df = pd.read_csv("data/students.csv")
        
        student_id = int(input("Enter Student ID to delete: "))
        if student_id not in df["student_id"].values:
            print('Student not found.')
            return
        df = df[df["student_id"] != student_id]
        
        df.to_csv("data/students.csv", index= False)
        print(f"Student deleted successfully.") 
        
    def get_all_students(self):
        df = pd.read_csv("data/students.csv")
        return df
        
    