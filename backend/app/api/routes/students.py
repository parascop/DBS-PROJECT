from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.student import Student
from app.schemas.student import StudentRead, StudentUpdate


router = APIRouter()


@router.get("/me", response_model=StudentRead)
def read_profile(current_user: Student = Depends(get_current_user)) -> Student:
    return current_user


@router.put("/me", response_model=StudentRead)
def update_profile(
    payload: StudentUpdate,
    db: Session = Depends(get_db),
    current_user: Student = Depends(get_current_user),
) -> Student:
    update_data = payload.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(current_user, field, value)

    db.add(current_user)
    db.commit()
    db.refresh(current_user)
    return current_user


@router.get("/", response_model=list[StudentRead])
def list_students(db: Session = Depends(get_db)) -> list[Student]:
    return db.query(Student).order_by(Student.created_at.desc()).all()


@router.get("/{student_id}", response_model=StudentRead)
def get_student(student_id: int, db: Session = Depends(get_db)) -> Student:
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Student not found")
    return student

