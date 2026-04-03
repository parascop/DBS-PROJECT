from __future__ import annotations

from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, HttpUrl, model_validator

from app.schemas.student import StudentRead


ProjectStatus = Literal["pending", "approved", "rejected"]


class TechStackRead(BaseModel):
    id: int
    name: str

    model_config = ConfigDict(from_attributes=True)


class CategoryRead(BaseModel):
    id: int
    name: str

    model_config = ConfigDict(from_attributes=True)


class ProjectCreate(BaseModel):
    title: str
    description: str
    github_url: HttpUrl
    demo_url: Optional[HttpUrl] = None
    tech_stacks: list[str]
    categories: list[str]


class AdminProjectReview(BaseModel):
    visibility_status: ProjectStatus


class ProjectRead(BaseModel):
    id: int
    title: str
    description: str
    github_url: HttpUrl
    demo_url: Optional[HttpUrl] = None
    visibility_status: ProjectStatus
    created_at: datetime
    owner: StudentRead
    tech_stacks: list[TechStackRead]
    categories: list[CategoryRead]
    likes_count: int = 0

    model_config = ConfigDict(from_attributes=True)

    @model_validator(mode="before")
    @classmethod
    def populate_likes_count(cls, value):
        if hasattr(value, "likes"):
            data = {field: getattr(value, field) for field in value.__mapper__.columns.keys()}
            data["owner"] = value.owner
            data["tech_stacks"] = value.tech_stacks
            data["categories"] = value.categories
            data["likes_count"] = len(value.likes)
            return data
        return value
