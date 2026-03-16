"""
Simple in-memory job store.
For production, swap with Redis or a database.
Stores up to MAX_JOBS recent jobs; older ones are evicted.
"""

import threading
from collections import OrderedDict
from models.schemas import JobStatus

MAX_JOBS = 500
_store: OrderedDict = OrderedDict()
_lock = threading.Lock()


def create_job(job_id: str):
    with _lock:
        if len(_store) >= MAX_JOBS:
            _store.popitem(last=False)  # evict oldest
        _store[job_id] = {
            "status":     JobStatus.pending,
            "result_url": None,
            "error":      None,
        }


def update_job(job_id: str, **kwargs):
    with _lock:
        if job_id in _store:
            _store[job_id].update(kwargs)


def get_job(job_id: str) -> dict | None:
    with _lock:
        return dict(_store.get(job_id, {}))