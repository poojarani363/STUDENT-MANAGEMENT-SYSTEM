"""
Student Management System (simple console version)
Run with: python student_management_system.py
"""

import json
import os

DATA_FILE = "students.json"


def load_students():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return []


def save_students(students):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(students, f, indent=4)


def add_student(students):
    student_id = input("Enter student ID: ").strip()
    if any(s["id"] == student_id for s in students):
        print("A student with this ID already exists.")
        return
    name = input("Enter name: ").strip()
    course = input("Enter course: ").strip()
    try:
        marks = float(input("Enter marks (0-100): ").strip())
    except ValueError:
        print("Marks must be a number.")
        return
    students.append({"id": student_id, "name": name, "course": course, "marks": marks})
    save_students(students)
    print("Student added.")


def view_students(students):
    if not students:
        print("No students found.")
        return
    print("\n{:<10} {:<20} {:<15} {:<8}".format("ID", "Name", "Course", "Marks"))
    print("-" * 55)
    for s in students:
        print("{:<10} {:<20} {:<15} {:<8}".format(s["id"], s["name"], s["course"], s["marks"]))
    print()


def search_student(students):
    student_id = input("Enter student ID to search: ").strip()
    for s in students:
        if s["id"] == student_id:
            print(f"Name: {s['name']}\nCourse: {s['course']}\nMarks: {s['marks']}")
            return
    print("Student not found.")


def update_student(students):
    student_id = input("Enter student ID to update: ").strip()
    for s in students:
        if s["id"] == student_id:
            s["name"] = input(f"New name [{s['name']}]: ").strip() or s["name"]
            s["course"] = input(f"New course [{s['course']}]: ").strip() or s["course"]
            new_marks = input(f"New marks [{s['marks']}]: ").strip()
            if new_marks:
                try:
                    s["marks"] = float(new_marks)
                except ValueError:
                    print("Invalid marks, keeping old value.")
            save_students(students)
            print("Student updated.")
            return
    print("Student not found.")


def delete_student(students):
    student_id = input("Enter student ID to delete: ").strip()
    for s in students:
        if s["id"] == student_id:
            students.remove(s)
            save_students(students)
            print("Student deleted.")
            return
    print("Student not found.")


def main():
    students = load_students()
    while True:
        print("\n=== Student Management System ===")
        print("1. Add student")
        print("2. View all students")
        print("3. Search student")
        print("4. Update student")
        print("5. Delete student")
        print("6. Exit")
        choice = input("Choose an option: ").strip()

        if choice == "1":
            add_student(students)
        elif choice == "2":
            view_students(students)
        elif choice == "3":
            search_student(students)
        elif choice == "4":
            update_student(students)
        elif choice == "5":
            delete_student(students)
        elif choice == "6":
            print("Goodbye!")
            break
        else:
            print("Invalid option, try again.")


if __name__ == "__main__":
    main()
