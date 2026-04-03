from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload

from app.api.deps import get_current_admin, get_current_user
from app.db.session import get_db
from app.models.project import Category, Project, ProjectLike, TechStack
from app.models.student import Student
from app.schemas.project import (
    AdminProjectReview,
    CategoryRead,
    ProjectCreate,
    ProjectRead,
    ProjectStatus,
    TechStackRead,
)


router = APIRouter()


def _get_or_create_tech_stack(db: Session, name: str) -> TechStack:
    tech = db.query(TechStack).filter(TechStack.name.ilike(name.strip())).first()
    if not tech:
        tech = TechStack(name=name.strip())
        db.add(tech)
        db.flush()
    return tech


def _get_or_create_category(db: Session, name: str) -> Category:
    category = db.query(Category).filter(Category.name.ilike(name.strip())).first()
    if not category:
        category = Category(name=name.strip())
        db.add(category)
        db.flush()
    return category


@router.post("/", response_model=ProjectRead, status_code=status.HTTP_201_CREATED)
def create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db),
    current_user: Student = Depends(get_current_user),
) -> Project:
    project = Project(
        title=payload.title,
        description=payload.description,
        github_url=payload.github_url,
        demo_url=payload.demo_url,
        visibility_status="pending",
        owner_id=current_user.id,
    )
    project.tech_stacks = [_get_or_create_tech_stack(db, name) for name in payload.tech_stacks]
    project.categories = [_get_or_create_category(db, name) for name in payload.categories]

    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.get("/", response_model=list[ProjectRead])
def list_projects(
    db: Session = Depends(get_db),
    batch: Optional[str] = Query(default=None),
    tech: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    status_filter: Optional[ProjectStatus] = Query(default=None, alias="status"),
) -> list[Project]:
    query = (
        db.query(Project)
        .options(
            joinedload(Project.owner),
            joinedload(Project.tech_stacks),
            joinedload(Project.categories),
            joinedload(Project.likes),
        )
        .join(Student)
    )

    if batch:
        query = query.filter(Student.batch == batch)
    if tech:
        query = query.join(Project.tech_stacks).filter(TechStack.name.ilike(f"%{tech}%"))
    if category:
        query = query.join(Project.categories).filter(Category.name.ilike(f"%{category}%"))
    if status_filter:
        query = query.filter(Project.visibility_status == status_filter)

    return query.order_by(Project.created_at.desc()).all()


@router.get("/meta/tech-stacks", response_model=list[TechStackRead])
def list_tech_stacks(db: Session = Depends(get_db)) -> list[TechStack]:
    return db.query(TechStack).order_by(TechStack.name.asc()).all()


@router.get("/meta/categories", response_model=list[CategoryRead])
def list_categories(db: Session = Depends(get_db)) -> list[Category]:
    return db.query(Category).order_by(Category.name.asc()).all()


@router.post("/{project_id}/like", response_model=ProjectRead)
def like_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: Student = Depends(get_current_user),
) -> Project:
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")

    existing = (
        db.query(ProjectLike)
        .filter(ProjectLike.project_id == project_id, ProjectLike.student_id == current_user.id)
        .first()
    )
    if not existing:
        db.add(ProjectLike(project_id=project_id, student_id=current_user.id))
        db.commit()
    db.refresh(project)
    return project


@router.patch("/{project_id}/review", response_model=ProjectRead)
def review_project(
    project_id: int,
    payload: AdminProjectReview,
    db: Session = Depends(get_db),
    _: Student = Depends(get_current_admin),
) -> Project:
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")

    project.visibility_status = payload.visibility_status
    db.add(project)
    db.commit()
    db.refresh(project)
    return project
