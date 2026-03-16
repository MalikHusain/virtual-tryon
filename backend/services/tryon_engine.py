"""
Virtual try-on using OOTDiffusion on Hugging Face Spaces (free).
Space: levihsu/OOTDiffusion
Includes: longer timeout, auto retry, better error messages.
"""

import os
import asyncio
import io
import time
from pathlib import Path

HF_TOKEN = os.getenv("HF_API_TOKEN", "")
MAX_RETRIES = 3
RETRY_DELAY = 5  # seconds between retries


async def run_tryon(person_path: Path, cloth_path: Path) -> bytes:
    """Call OOTDiffusion via Hugging Face. Returns result image bytes."""
    if not HF_TOKEN:
        return _demo_result(person_path)

    loop = asyncio.get_event_loop()
    result = await loop.run_in_executor(
        None,
        _sync_tryon_with_retry,
        person_path,
        cloth_path
    )
    return result


def _sync_tryon_with_retry(person_path: Path, cloth_path: Path) -> bytes:
    """Try up to MAX_RETRIES times before giving up."""
    last_error = None

    for attempt in range(1, MAX_RETRIES + 1):
        try:
            print(f"Attempt {attempt}/{MAX_RETRIES}...")
            return _sync_tryon(person_path, cloth_path)
        except Exception as e:
            last_error = e
            print(f"Attempt {attempt} failed: {e}")
            if attempt < MAX_RETRIES:
                print(f"Retrying in {RETRY_DELAY} seconds...")
                time.sleep(RETRY_DELAY)

    raise RuntimeError(f"All {MAX_RETRIES} attempts failed. Last error: {last_error}")


def _sync_tryon(person_path: Path, cloth_path: Path) -> bytes:
    """
    Single try-on attempt using OOTDiffusion Gradio space.
    Uses longer timeout to handle slow Hugging Face spaces.
    """
    import httpx
    from gradio_client import Client, handle_file

    # Set token via environment for gradio-client 2.x
    os.environ["HF_TOKEN"] = HF_TOKEN
    os.environ["HUGGING_FACE_HUB_TOKEN"] = HF_TOKEN

    print("Connecting to OOTDiffusion space...")

    # Increase httpx timeout globally — default is too short
    original_timeout = httpx._config.DEFAULT_TIMEOUT_CONFIG
    httpx._config.DEFAULT_TIMEOUT_CONFIG = httpx.Timeout(
        connect=30.0,
        read=300.0,    # 5 minutes read timeout
        write=60.0,
        pool=30.0,
    )

    try:
        client = Client(
            "levihsu/OOTDiffusion",
            httpx_kwargs={
                "timeout": httpx.Timeout(
                    connect=30.0,
                    read=300.0,
                    write=60.0,
                    pool=30.0,
                )
            }
        )
        print("Connected! Submitting try-on job...")

        result = client.predict(
            vton_img=handle_file(str(person_path)),
            garm_img=handle_file(str(cloth_path)),
            category="Upper-body",
            n_samples=1,
            n_steps=20,
            image_scale=2.0,
            seed=-1,
            api_name="/process_dc"
        )

        print(f"Raw result: {result}")
        print("Try-on complete! Extracting image...")

        # Result is List[Dict(image: filepath, caption: str | None)]
        if isinstance(result, list) and len(result) > 0:
            first = result[0]
            if isinstance(first, dict) and "image" in first:
                output_path = first["image"]
            else:
                output_path = str(first)
        else:
            output_path = str(result)

        print(f"Reading result from: {output_path}")
        return Path(output_path).read_bytes()

    finally:
        # Restore original timeout
        httpx._config.DEFAULT_TIMEOUT_CONFIG = original_timeout