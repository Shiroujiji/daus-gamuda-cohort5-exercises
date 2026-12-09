from fastapi import Depends, FastAPI

from dependencies import admin_dependency, auth_dependency
from routers import books, todos

app = FastAPI(title="Todos & Books API")

# Combine the books and todos routers
app.include_router(books.router)
app.include_router(todos.router)


# Apply different dependencies to different endpoints
@app.get("/public")
async def public_endpoint(
    auth: str = Depends(auth_dependency),
):
    return {"message": "Public endpoint"}


@app.get("/admin")
async def admin_endpoint(
    auth: str = Depends(auth_dependency),
    admin: str = Depends(admin_dependency),
):
    return {"message": "Admin endpoint"}
