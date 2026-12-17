from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Annotated
from pydantic import BaseModel, Field
import models
from database import engine, SessionLocal
from models import Todos
from fastapi.responses import JSONResponse
from typing import Optional
from router import auth

app = FastAPI()


class Todo(BaseModel):
    # id: int = Field(example=101)
    title: str = Field(example="Learn FastAPI")
    description: str = Field(
        max_length=100,
        example="Complete FastAPI CRUD project and practice Pydantic models.",
    )
    priority: int = Field(gt=0, lt=6, example=3)
    completed: bool = Field(example=False)


class TodoUpdate(BaseModel):
    title: Optional[str] = Field(default=None, example="Learn FastAPI")
    description: Optional[str] = Field(
        default=None,
        max_length=100,
        example="Complete FastAPI CRUD project and practice Pydantic models.",
    )
    priority: Optional[int] = Field(default=None, gt=0, lt=6, example=3)
    completed: Optional[bool] = Field(default=None, example=False)


models.Base.metadata.create_all(bind=engine)

app.include_router(auth.router)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]


@app.get("/")
def read_todos(db: db_dependency):
    return db.query(Todos).all()


@app.get("/todo/{todo_id}")
def read_specific_todos_by_id(db: db_dependency, todo_id: int):
    specific_todo = db.query(Todos).filter(Todos.id == todo_id).first()
    if specific_todo is not None:
        return specific_todo
    else:
        raise HTTPException(status_code=404, detail="Todo not found!!!")


@app.post("/create/")
def create_todos(db: db_dependency, new_todo: Todo):
    todo_model = Todos(**new_todo.model_dump())
    db.add(todo_model)
    db.commit()

    return JSONResponse(
        status_code=201, content={"massage": "Todo created successfully "}
    )


@app.put("/edit/{todo_id}")
def update_specific_todos_by_id(
    db: db_dependency, todo_id: int, update_todo: TodoUpdate
):
    todo = db.query(Todos).filter(Todos.id == todo_id).first()
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo not found!!!")

    update_data = update_todo.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(todo, key, value)

    db.commit()
    return JSONResponse(
        status_code=200, content={"message": "Todo updated successfully"}
    )


@app.delete("/delete/{todo_id}")
def delete_specific_todos_by_id(db: db_dependency, todo_id: int):
    todo = db.query(Todos).filter(Todos.id == todo_id).first()
    if todo is None:
        raise HTTPException(status_code=404, detail="Todo not found!!!")

    db.query(Todos).filter(Todos.id == todo_id).delete()

    db.commit()
    return JSONResponse(
        status_code=200, content={"message": "Todo deleted successfully"}
    )
