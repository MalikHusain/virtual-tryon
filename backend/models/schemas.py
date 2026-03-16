from pydantic import BaseModel
from typing import Optional
from enum import Enum


class JobStatus(str, Enum):
    pending    = "pending"
    processing = "processing"
    completed  = "completed"
    failed     = "failed"


class TryOnResponse(BaseModel):
    job_id: str
    status: JobStatus
    message: str = "Job submitted successfully"


class JobStatusResponse(BaseModel):
    job_id:     str
    status:     JobStatus
    result_url: Optional[str] = None
    error:      Optional[str] = None
    progress:   int = 0


class Garment(BaseModel):
    id:       int
    name:     str
    url:      str
    category: str


class HealthResponse(BaseModel):
    status:  str
    version: str
    replicate_configured: bool