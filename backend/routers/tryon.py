import uuid
import asyncio
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse

from models.schemas import TryOnResponse, JobStatusResponse, JobStatus
from services.image_processor import (
    validate_and_preprocess, save_upload, save_result, cleanup_upload
)
from services.tryon_engine import run_tryon
from services.job_store    import create_job, update_job, get_job

import os
RESULTS_DIR = Path(os.getenv("RESULTS_DIR", "./results"))

router = APIRouter(prefix="/api/tryon", tags=["tryon"])


async def _process_job(job_id: str, person_path: Path, cloth_path: Path):
    """Background task: run AI model, save result, update job store."""
    update_job(job_id, status=JobStatus.processing)
    try:
        result_bytes = await run_tryon(person_path, cloth_path)
        result_path  = save_result(result_bytes, job_id)
        update_job(
            job_id,
            status=JobStatus.completed,
            result_url=f"/api/tryon/result/{job_id}",
        )
    except Exception as e:
        update_job(job_id, status=JobStatus.failed, error=str(e))
    finally:
        cleanup_upload(person_path)
        cleanup_upload(cloth_path)


@router.post("/start", response_model=TryOnResponse)
async def start_tryon(
    background_tasks: BackgroundTasks,
    person_image: UploadFile = File(..., description="Full-body photo of the person"),
    cloth_image:  UploadFile = File(..., description="Flat-lay or model image of the garment"),
):
    """
    Accept person + cloth images, validate, preprocess, queue AI job.
    Returns a job_id to poll for status.
    """
    # Read + validate person image
    try:
        person_bytes, _ = validate_and_preprocess(
            await person_image.read(), person_image.content_type or "image/jpeg"
        )
    except ValueError as e:
        raise HTTPException(status_code=422, detail=f"Person image: {e}")

    # Read + validate cloth image
    try:
        cloth_bytes, _ = validate_and_preprocess(
            await cloth_image.read(), cloth_image.content_type or "image/jpeg"
        )
    except ValueError as e:
        raise HTTPException(status_code=422, detail=f"Cloth image: {e}")

    job_id = uuid.uuid4().hex
    create_job(job_id)

    person_path = save_upload(person_bytes, prefix="person")
    cloth_path  = save_upload(cloth_bytes,  prefix="cloth")

    background_tasks.add_task(_process_job, job_id, person_path, cloth_path)

    return TryOnResponse(job_id=job_id, status=JobStatus.pending)


@router.get("/status/{job_id}", response_model=JobStatusResponse)
async def job_status(job_id: str):
    """Poll the status of a try-on job."""
    job = get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return JobStatusResponse(job_id=job_id, **job)


@router.get("/result/{job_id}")
async def get_result(job_id: str):
    """Serve the result image file."""
    path = RESULTS_DIR / f"{job_id}.png"
    if not path.exists():
        raise HTTPException(status_code=404, detail="Result not found")
    return FileResponse(str(path), media_type="image/png")