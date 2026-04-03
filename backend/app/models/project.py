from __future__ import annotations

from datetime import datetime
from typing import Optional

from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Table, Text, UniqueConstraint, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.session import Base


project_tech_stacks = Table(
    "project_tech_stacks",
    Base.metadata,
    Column("project_id", ForeignKey("projects.id"), primary_key=True),
    Column("tech_stack_id", ForeignKey("tech_stacks.id"), primary_key=True),
)

project_categories = Table(
    "project_categories",
    Base.metadata,
    Column("project_id", ForeignKey("projects.id"), primary_key=True),
    Column("category_id", ForeignKey("categories.id"), primary_key=True),
)


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    github_url: Mapped[str] = mapped_column(String(255), nullable=False)
    demo_url: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    visibility_status: Mapped[str] = mapped_column(String(20), default="pending", index=True)
    owner_id: Mapped[int] = mapped_column(ForeignKey("students.id"), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    owner = relationship("Student", back_populates="projects")
    tech_stacks = relationship("TechStack", secondary=project_tech_stacks, back_populates="projects")
    categories = relationship("Category", secondary=project_categories, back_populates="projects")
    likes = relationship("ProjectLike", back_populates="project", cascade="all, delete-orphan")


class TechStack(Base):
    __tablename__ = "tech_stacks"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)

    projects = relationship("Project", secondary=project_tech_stacks, back_populates="tech_stacks")


class Category(Base):
    __tablename__ = "categories"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)

    projects = relationship("Project", secondary=project_categories, back_populates="categories")


class ProjectLike(Base):
    __tablename__ = "project_likes"
    __table_args__ = (UniqueConstraint("project_id", "student_id", name="uq_project_student_like"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    project_id: Mapped[int] = mapped_column(ForeignKey("projects.id"), nullable=False)
    student_id: Mapped[int] = mapped_column(ForeignKey("students.id"), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    project = relationship("Project", back_populates="likes")
    student = relationship("Student", back_populates="likes")
