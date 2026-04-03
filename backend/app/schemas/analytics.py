from pydantic import BaseModel


class BatchActivity(BaseModel):
    batch: str
    project_count: int


class TechTrend(BaseModel):
    name: str
    usage_count: int


class AnalyticsSummary(BaseModel):
    total_students: int
    total_projects: int
    approved_projects: int
    total_likes: int
    batch_activity: list[BatchActivity]
    tech_trends: list[TechTrend]

