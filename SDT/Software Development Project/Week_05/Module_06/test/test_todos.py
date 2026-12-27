import pytest

from test.test_main import client
from main import app
from fastapi import status
from router.auth import get_current_user
from database import SessionLocal
from models import Todos
def override_get_current_user():
    return {"id": 1, "username": "testuser"}


@pytest.fixture
def test_todo():
    db = SessionLocal()

    todo = Todos(
        title="Learn FastAPI",
        description="Complete FastAPI CRUD project and practice Pydantic models.",
        priority=3,
        completed=False,
        owner_id=1,
    )

    db.add(todo)
    db.commit()
    db.refresh(todo)
    yield todo

    db.query(Todos).filter(Todos.id == todo.id).delete()
    db.commit()
    db.close()


app.dependency_overrides[get_current_user] = override_get_current_user


def test_read_todos():
    response = client.get("/")
    assert response.status_code == status.HTTP_200_OK


def test_read_specific_todos_by_id(test_todo):
    response = client.get(f"/todo/{test_todo.id}")
    assert response.status_code == status.HTTP_200_OK

def test_create_todos():
    request_data = {
        "title": "New Todo",
        "description": "New todo description",
        "priority": 4,
        "completed": False,
    }
    response = client.post("/create/",json = request_data)
    assert response.status_code == status.HTTP_201_CREATED
    assert response.json() == {"message": "Todo created successfully"}

    # Verify it was actually saved in the database
    db = SessionLocal()
    model = db.query(Todos).filter(Todos.title == "New Todo").first()
    assert model is not None
    assert model.title == request_data["title"]
    assert model.description == request_data["description"]
    assert model.priority == request_data["priority"]
    assert model.completed == request_data["completed"]
    assert model.owner_id == 1

    # Cleanup so the database stays clean
    db.delete(model)
    db.commit()
    db.close()


def test_update_todo(test_todo):
    request_data = {
        "title": "Learn FastAPI Updated",
        "description": "Updated description for testing.",
        "priority": 5,
        "completed": True,
    }

    response = client.put(f"/edit/{test_todo.id}", json=request_data)
    assert response.status_code == status.HTTP_200_OK

    db = SessionLocal()
    model = db.query(Todos).filter(Todos.id == test_todo.id).first()
    assert model.title == request_data["title"]
    assert model.description == request_data["description"]
    assert model.priority == request_data["priority"]
    assert model.completed == request_data["completed"]
    db.close()


def test_delete_todo(test_todo):
    response = client.delete(f"/delete/{test_todo.id}")
    assert response.status_code == status.HTTP_200_OK

    db = SessionLocal()
    model = db.query(Todos).filter(Todos.id == test_todo.id).first()
    assert model is None
    db.close()
