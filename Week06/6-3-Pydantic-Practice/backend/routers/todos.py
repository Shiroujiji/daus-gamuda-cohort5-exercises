from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field

from dependencies import admin_dependency, auth_dependency

router = APIRouter(prefix="/todos", tags=["Todos"])


# ---------- Pydantic models ----------
class TodoCreate(BaseModel):
    title: str = Field(min_length=1)
    description: str = ""
    completed: bool = False


class Todo(TodoCreate):
    id: int


# ---------- In-memory "database" ----------
todos_db: list[Todo] = [
    Todo(id=1, title="Learn Pydantic", description="Models and validation"),
    Todo(id=2, title="Learn routers", description="Split endpoints into files"),
]


def find_todo(todo_id: int) -> Todo:
    for todo in todos_db:
        if todo.id == todo_id:
            return todo
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Todo not found")


# ---------- Endpoints ----------
@router.get("", response_model=list[Todo])
async def list_todos(auth: str = Depends(auth_dependency)):
    return todos_db


@router.get("/{todo_id}", response_model=Todo)
async def get_todo(todo_id: int, auth: str = Depends(auth_dependency)):
    return find_todo(todo_id)


@router.post("", response_model=Todo, status_code=status.HTTP_201_CREATED)
async def create_todo(payload: TodoCreate, auth: str = Depends(auth_dependency)):
    new_id = max((t.id for t in todos_db), default=0) + 1
    todo = Todo(id=new_id, **payload.model_dump())
    todos_db.append(todo)
    return todo


@router.put("/{todo_id}", response_model=Todo)
async def update_todo(todo_id: int, payload: TodoCreate, auth: str = Depends(auth_dependency)):
    todo = find_todo(todo_id)
    updated = Todo(id=todo.id, **payload.model_dump())
    todos_db[todos_db.index(todo)] = updated
    return updated


# Deleting needs both auth and admin
@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_todo(
    todo_id: int,
    auth: str = Depends(auth_dependency),
    admin: str = Depends(admin_dependency),
):
    todo = find_todo(todo_id)
    todos_db.remove(todo)
