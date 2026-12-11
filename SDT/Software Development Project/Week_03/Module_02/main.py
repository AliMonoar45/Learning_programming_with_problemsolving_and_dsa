import json

from fastapi import FastAPI, Path, HTTPException, Query, Body

app = FastAPI()


#  load data
def load_data():
    with open("students.json", "r") as f:
        data = json.load(f)
    return data


# save data
def save_data(data):
    with open("students.json", "w") as f:
        json.dump(data,f)



# home route
@app.get("/")
def hello():
    return "Student Management System API"


# about route
@app.get("/about")
def about():
    return "Fully functional API to manage our student records"


# view all students
@app.get("/view")
def view_students():
    data = load_data()
    return data


# view single student by id
@app.get("/view/{student_id}")
def view_student_by_id(
    student_id: str = Path(..., description="Student id of the student", example="S001")
):
    data = load_data()
    if student_id in data:
        return data[student_id]
    else:
        raise HTTPException(status_code=404, detail="Student not found")


# quary paramiter sort and sort by ascending and desc
@app.get("/sort")
def view_sorted_students(
    sorted_by: str = Query(
        ..., description="Sort on the basis of class, age, roll, marks", example="S001"
    ), order: str = Query('asc',description="choose order : asc or desc")
):
    valid_fields = [
        "age",
        "Class",
        "roll",
        "math_marks",
        "english_marks",
        "science_marks",
    ]

    if sorted_by not in valid_fields:
        raise HTTPException(
            status_code=404, detail=f"Invalid field, select from {valid_fields}"
        )

    if order not in ['asc','desc']:
        raise HTTPException(
                    status_code=404, detail=f"Choose between asc or desc"
                )
    data = load_data()
    sort_order = True if order == 'desc' else False
    sorted_data = list(data.values())
    sorted_data.sort(key= lambda x: x[sorted_by],reverse=sort_order)

    return sorted_data


#  post

@app.post("/create")
def create_student(student: dict = Body()):
    data = load_data()
    student_id = student["id"]
    data[student_id]=student

    del data[student_id]["id"]

    save_data(data)

    return f'sucessfully student created {student}'