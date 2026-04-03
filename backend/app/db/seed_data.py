from sqlalchemy.orm import Session

from app.core.security import get_password_hash
from app.db.init_db import init_db
from app.db.session import SessionLocal
from app.models.project import Category, Project, TechStack
from app.models.student import Student


def seed() -> None:
    init_db()
    db: Session = SessionLocal()

    if db.query(Student).first():
        db.close()
        return

    admin = Student(
        full_name="Faculty Admin",
        email="admin@department.edu",
        university_id="ADM-001",
        batch="Faculty",
        bio="Moderator account for project review.",
        github_url="https://github.com/department-admin",
        linkedin_url="https://linkedin.com/in/department-admin",
        password_hash=get_password_hash("admin123"),
        role="admin",
    )
    student = Student(
        full_name="Aarav Mehta",
        email="aarav@department.edu",
        university_id="CS-2024-001",
        batch="2024",
        bio="Interested in analytics platforms and developer tooling.",
        github_url="https://github.com/aaravmehta",
        linkedin_url="https://linkedin.com/in/aaravmehta",
        password_hash=get_password_hash("student123"),
        role="student",
    )

    react = TechStack(name="React")
    fastapi = TechStack(name="FastAPI")
    mysql = TechStack(name="MySQL")
    analytics = Category(name="Analytics")
    web = Category(name="Web Development")

    project = Project(
        title="Innovation Archive Portal",
        description="A searchable archive for student technical achievements with approval and analytics workflows.",
        github_url="https://github.com/example/innovation-archive",
        demo_url="https://example.com/demo",
        visibility_status="approved",
        owner=student,
        tech_stacks=[react, fastapi, mysql],
        categories=[analytics, web],
    )

    db.add_all([admin, student, project])
    db.commit()
    db.close()


if __name__ == "__main__":
    seed()

