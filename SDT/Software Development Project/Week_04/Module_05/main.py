import json

from fastapi import FastAPI, Path, HTTPException, Query, Body
from pydantic import BaseModel, Field
from typing import Annotated, Optional
from fastapi.responses import JSONResponse

app = FastAPI()


# pydantic student create
class Student(BaseModel):
    id: Annotated[
        str, Field(..., description="Student id of the student", examples=["S001"])
    ]
    name: Annotated[
        str, Field(..., description="Name of the student", examples=["Fatema Khatun"])
    ]
    age: Annotated[
        int, Field(..., gt=0, lt=100, description="Age of the student", examples=["12"])
    ]
    student_class: Annotated[
        int, Field(..., gt=0, lt=13, description="Class of the student", examples=["7"])
    ]
    roll: Annotated[
        int, Field(..., gt=0, lt=101, description="Roll of the student", examples=["7"])
    ]
    math_marks: Annotated[
        int,
        Field(
            ..., gt=0, lt=101, description="Math marks of the student", examples=["60"]
        ),
    ]
    english_marks: Annotated[
        int,
        Field(
            ...,
            gt=0,
            lt=101,
            description="English marks of the student",
            examples=["60"],
        ),
    ]
    science_marks: Annotated[
        int,
        Field(
            ...,
            gt=0,
            lt=101,
            description="Science marks of the student",
            examples=["60"],
        ),
    ]
    phone: Annotated[
        str,
        Field(..., description="Phone number of the student", examples=["01700000000"]),
    ]


#  student update
class StudentUpdate(BaseModel):
    name: Annotated[Optional[str], Field(default=None)]
    age: Annotated[Optional[int], Field(default=None)]
    student_class: Annotated[Optional[int], Field(default=None)]
    roll: Annotated[Optional[int], Field(default=None)]
    math_marks: Annotated[Optional[int], Field(default=None)]
    english_marks: Annotated[Optional[int], Field(default=None)]
    science_marks: Annotated[Optional[int], Field(default=None)]
    phone: Annotated[Optional[str], Field(default=None)]


#  load data
def load_data():
    with open("students.json", "r") as f:
        data = json.load(f)
    return data


# save data
def save_data(data):
    with open("students.json", "w") as f:
        json.dump(data, f)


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
        ...,
        description="Sort on the basis of student_class, age, roll, marks",
        example="S001",
    ),
    order: str = Query("asc", description="choose order : asc or desc"),
):
    valid_fields = [
        "age",
        "student_class",
        "roll",
        "math_marks",
        "english_marks",
        "science_marks",
    ]

    if sorted_by not in valid_fields:
        raise HTTPException(
            status_code=404, detail=f"Invalid field, select from {valid_fields}"
        )

    if order not in ["asc", "desc"]:
        raise HTTPException(status_code=404, detail=f"Choose between asc or desc")
    data = load_data()
    sort_order = True if order == "desc" else False
    sorted_data = list(data.values())
    sorted_data.sort(key=lambda x: x[sorted_by], reverse=sort_order)

    return sorted_data


#  post


@app.post("/create")
def create_student(student: Student = Body()):
    data = load_data()

    if student.id in data:
        raise HTTPException(status_code=400, detail="Student id already exist")

    # student_id = student.id
    data[student.id] = student.model_dump(exclude=["id"])

    # del data[student_id]["id"]

    save_data(data)

    return JSONResponse(
        status_code=201, content=f"Student created succesfully: {student}"
    )


# update student
@app.put("/edit/{student_id}")
def update_student(student_id: str, student: StudentUpdate):
    data = load_data()

    if student_id not in data:
        raise HTTPException(status_code=404, detail="Student id does not exist")

    updates = student.model_dump(exclude_unset=True)
    data[student_id].update(updates)

    save_data(data)

    return {
        "message": "Student updated successfully",
        "student_id": student_id,
        "updated_fields": updates,
    }


# delete student
@app.delete("/delete/{student_id}")
def update_student(student_id: str):
    data = load_data()

    if student_id not in data:
        raise HTTPException(status_code=404, detail="Student id does not exist")

    del data[student_id]

    save_data(data)

    return {
        "message": "Student deleted successfully"
    }
