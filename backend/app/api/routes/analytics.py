from sqlalchemy import func
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends

from app.db.session import get_db
from app.models.project import Project, ProjectLike, TechStack
from app.models.student import Student
from app.schemas.analytics import AnalyticsSummary, BatchActivity, TechTrend


router = APIRouter()


@router.get("/summary", response_model=AnalyticsSummary)
def analytics_summary(db: Session = Depends(get_db)) -> AnalyticsSummary:
    total_students = db.query(func.count(Student.id)).scalar() or 0
    total_projects = db.query(func.count(Project.id)).scalar() or 0
    approved_projects = db.query(func.count(Project.id)).filter(Project.visibility_status == "approved").scalar() or 0
    total_likes = db.query(func.count(ProjectLike.id)).scalar() or 0

    batch_activity = (
        db.query(Student.batch, func.count(Project.id).label("project_count"))
        .join(Project, Project.owner_id == Student.id)
        .group_by(Student.batch)
        .order_by(func.count(Project.id).desc())
        .all()
    )

    tech_trends = (
        db.query(TechStack.name, func.count(TechStack.id).label("usage_count"))
        .join(TechStack.projects)
        .group_by(TechStack.name)
        .order_by(func.count(TechStack.id).desc())
        .limit(5)
        .all()
    )

    return AnalyticsSummary(
        total_students=total_students,
        total_projects=total_projects,
        approved_projects=approved_projects,
        total_likes=total_likes,
        batch_activity=[BatchActivity(batch=row[0], project_count=row[1]) for row in batch_activity],
        tech_trends=[TechTrend(name=row[0], usage_count=row[1]) for row in tech_trends],
    )

