from typing import Annotated
from fastapi import Depends, FastAPI,APIRouter
from fastapi.responses import JSONResponse
from pydantic import BaseModel,Field
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Users
from passlib.context import CryptContext


router = APIRouter()
bcrypt_context = CryptContext(schemes=['bcrypt'],deprecated='auto')


class CreateUsers(BaseModel):
    email: str = Field(example="john.doe@example.com")
    username: str = Field(example="johndoe")
    firstName: str = Field(example="John")
    lastName: str = Field(example="Doe")
    password: str = Field(example="StrongPassword123")
    role: str = Field(example="user")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]


@router.post("/createuser")
def create_users( db: db_dependency,new_user: CreateUsers):
    user_model = Users(
        email = new_user.email,
        username = new_user.username,
        firstName = new_user.firstName,
        lastName = new_user.lastName,
        hash_password = bcrypt_context.hash(new_user.password),
        is_active = True,
        role = new_user.role
    )

    db.add(user_model)
    db.commit()

    return JSONResponse( 
            status_code=201, content={"massage": "User created successfully "}
        )
