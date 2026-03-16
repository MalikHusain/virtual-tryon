from fastapi import APIRouter
from models.schemas import Garment

router = APIRouter(prefix="/api/garments", tags=["garments"])

SAMPLE_GARMENTS = [
    Garment(id=1, name="White T-Shirt",       url="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop", category="Top"),
    Garment(id=2, name="Blue Denim Shirt",    url="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop", category="Top"),
    Garment(id=3, name="Black Hoodie",        url="https://images.unsplash.com/photo-1565693413579-8ff3fdc1b03b?w=400&h=500&fit=crop", category="Top"),
    Garment(id=4, name="White Formal Shirt",  url="https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop", category="Top"),
    Garment(id=5, name="Brown Leather Jacket",url="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop", category="Top"),
    Garment(id=6, name="Floral Summer Dress", url="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop", category="Dress"),
]


@router.get("", response_model=list[Garment])
async def list_garments():
    """Return list of sample garments."""
    return SAMPLE_GARMENTS