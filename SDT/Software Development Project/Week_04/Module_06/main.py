from fastapi import FastAPI,Depends,HTTPException
from sqlalchemy.orm import Session
from typing import Annotated
import models
from database import engine,SessionLocal
from models import Todos


app=FastAPI()

models.Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session,Depends(get_db)]

@app.get('/')
def read_todos(db: db_dependency):
    return db.query(Todos).all()


@app.get("/todo/{todo_id}")
def read_specific_todos_by_id(db: db_dependency, todo_id: int):
    specific_todo = db.query(Todos).filter(Todos.id == todo_id).first()
    if specific_todo is not None:
        return specific_todo
    else:
        raise HTTPException(status_code=404, detail='Todo not found!!!')

