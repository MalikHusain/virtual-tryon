import io
import os
import uuid
from pathlib import Path
from PIL import Image, ImageOps

UPLOAD_DIR  = Path(os.getenv("UPLOAD_DIR",  "./uploads"))
RESULTS_DIR = Path(os.getenv("RESULTS_DIR", "./results"))
MAX_MB      = int(os.getenv("MAX_FILE_SIZE_MB", 10))

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
RESULTS_DIR.mkdir(parents=True, exist_ok=True)

# OOTDiffusion expects 768x1024
TARGET_W, TARGET_H = 768, 1024
ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}


def validate_and_preprocess(file_bytes: bytes, content_type: str) -> tuple[bytes, str]:
    """
    Validate image, resize to model input size, return (processed_bytes, ext).
    Raises ValueError on bad input.
    """
    if content_type not in ALLOWED_TYPES:
        raise ValueError(f"Unsupported file type: {content_type}. Use JPEG, PNG or WEBP.")

    if len(file_bytes) > MAX_MB * 1024 * 1024:
        raise ValueError(f"File too large. Max size is {MAX_MB} MB.")

    try:
        img = Image.open(io.BytesIO(file_bytes)).convert("RGB")
    except Exception:
        raise ValueError("Could not open image. Please upload a valid image file.")

    # Resize to model input while preserving aspect ratio (pad with white)
    img = ImageOps.fit(img, (TARGET_W, TARGET_H), method=Image.LANCZOS)

    buf = io.BytesIO()
    img.save(buf, format="PNG")
    return buf.getvalue(), ".png"


def save_upload(file_bytes: bytes, prefix: str = "img") -> Path:
    """Save preprocessed bytes to UPLOAD_DIR, return the path."""
    name = f"{prefix}_{uuid.uuid4().hex}.png"
    path = UPLOAD_DIR / name
    path.write_bytes(file_bytes)
    return path


def save_result(file_bytes: bytes, job_id: str) -> Path:
    """Save result image to RESULTS_DIR, return the path."""
    path = RESULTS_DIR / f"{job_id}.png"
    path.write_bytes(file_bytes)
    return path


def cleanup_upload(path: Path):
    """Delete upload file after processing."""
    try:
        if path and path.exists():
            path.unlink()
    except Exception:
        pass