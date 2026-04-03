from __future__ import annotations

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr, HttpUrl


class StudentBase(BaseModel):
    full_name: str
    email: EmailStr
    university_id: str
    batch: str
    bio: Optional[str] = None
    github_url: Optional[HttpUrl] = None
    linkedin_url: Optional[HttpUrl] = None
    role: str = "student"


class StudentCreate(StudentBase):
    password: str


class StudentUpdate(BaseModel):
    full_name: Optional[str] = None
    batch: Optional[str] = None
    bio: Optional[str] = None
    github_url: Optional[HttpUrl] = None
    linkedin_url: Optional[HttpUrl] = None


class StudentRead(StudentBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
