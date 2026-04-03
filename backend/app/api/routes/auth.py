from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import create_access_token, get_password_hash, verify_password
from app.db.session import get_db
from app.models.student import Student
from app.schemas.auth import Token
from app.schemas.student import StudentCreate, StudentRead


router = APIRouter()


@router.post("/signup", response_model=StudentRead, status_code=status.HTTP_201_CREATED)
def signup(payload: StudentCreate, db: Session = Depends(get_db)) -> Student:
    existing = db.query(Student).filter(Student.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")

    student = Student(
        full_name=payload.full_name,
        email=payload.email,
        university_id=payload.university_id,
        batch=payload.batch,
        bio=payload.bio,
        github_url=payload.github_url,
        linkedin_url=payload.linkedin_url,
        password_hash=get_password_hash(payload.password),
        role=payload.role,
    )
    db.add(student)
    db.commit()
    db.refresh(student)
    return student


@router.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)) -> Token:
    user = db.query(Student).filter(Student.email == form_data.username).first()
    if not user or not verify_password(form_data.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")

    expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(subject=user.email, expires_delta=expires)
    return Token(access_token=access_token, role=user.role, full_name=user.full_name)

