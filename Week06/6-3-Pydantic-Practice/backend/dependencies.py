from fastapi import Request


# Different "middleware" as dependencies
async def auth_dependency(request: Request):
    # Authentication Logic
    print("Auth middleware executed")
    return "authenticated"


async def admin_dependency(request: Request):
    # Admin-specific logic
    print("Admin middleware executed")
    return "admin-verified"
