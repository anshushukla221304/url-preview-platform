from datetime import datetime
from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: EmailStr

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class PreviewCreate(BaseModel):
    url: str


class PreviewOut(BaseModel):
    id: int
    url: str
    title: str | None = None
    description: str | None = None
    image: str | None = None
    created_at: datetime

    class Config:
        from_attributes = True
