# FitAI — Virtual Try-On

> Try clothes on yourself before you buy — powered by AI, completely free.

---

## What is FitAI?

FitAI is an AI-powered virtual try-on web application built for e-commerce. Upload a photo of yourself and any garment image, and our AI generates a photorealistic image of you wearing that garment in seconds. No fitting room needed.

---

## Features

- Upload your photo and any garment image
- AI fits the cloth on your body automatically
- Before/after comparison slider on result
- 6 sample garments to try instantly
- Dark mode and light mode toggle
- Download your result image
- 3 automatic retries if AI is slow
- 100% free — no credit card needed

---

## Tech Stack

| Layer    | Technology                           |
|----------|--------------------------------------|
| Frontend | React 18, Tailwind CSS, Lucide Icons |
| Backend  | FastAPI, Python 3.11, Uvicorn        |
| AI Model | OOTDiffusion via Hugging Face (free) |
| Storage  | Local filesystem                     |

---

## How the AI Pipeline Works

```
Person photo  ──┐
                ├──► Validate + Resize to 768x1024
Cloth image   ──┘
                           │
                           ▼
                  Hugging Face Space
                  levihsu/OOTDiffusion
                    • Body pose detection
                    • Cloth segmentation
                    • Cloth warping to body
                    • Diffusion image blending
                           │
                           ▼
                  Result PNG saved locally
                  URL returned to frontend
                           │
                           ▼
                  Before/after slider shown
```

---

## Project Structure

```
virtual-tryon/
├── frontend/
│   ├── src/
│   │   ├── App.js                  # Theme context + dark/light mode
│   │   ├── index.css               # CSS variables for theming
│   │   ├── components/
│   │   │   ├── Header.jsx          # Navbar with dark/light toggle
│   │   │   ├── ImageDropZone.jsx   # Drag and drop image uploader
│   │   │   ├── SampleGarments.jsx  # 6 sample garments grid
│   │   │   ├── ProgressBar.jsx     # Job progress tracker
│   │   │   ├── ResultViewer.jsx    # Before/after comparison slider
│   │   │   └── HowItWorks.jsx      # How it works section
│   │   ├── pages/
│   │   │   └── TryOnPage.jsx       # Main try-on page
│   │   ├── hooks/
│   │   │   └── useTryOnJob.js      # Polling hook for job status
│   │   └── utils/
│   │       └── api.js              # Axios API client
│   └── package.json
│
├── backend/
│   ├── main.py                     # FastAPI app entry point
│   ├── routers/
│   │   ├── tryon.py                # /api/tryon/* endpoints
│   │   └── garments.py             # /api/garments endpoint
│   ├── services/
│   │   ├── tryon_engine.py         # Hugging Face AI model call
│   │   ├── image_processor.py      # Validate and resize images
│   │   └── job_store.py            # In-memory job status tracker
│   ├── models/
│   │   └── schemas.py              # Pydantic models
│   └── requirements.txt
│
└── docker-compose.yml
```

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tryon/start` | Submit person + garment images, returns job_id |
| GET | `/api/tryon/status/{job_id}` | Poll job status |
| GET | `/api/tryon/result/{job_id}` | Download result image |
| GET | `/api/garments` | List sample garments |
| GET | `/api/health` | Health check |

---

## Free Tier Details

| Service      | Free Tier                            |
|--------------|--------------------------------------|
| Hugging Face | Free account — no credit card needed |
| OOTDiffusion | Public Hugging Face space — free     |
| Storage      | Your local disk — no cloud needed    |
| Frontend     | Vercel free tier for deployment      |
| Backend      | Render or Railway free tier          |

---

## Tips for Best Results

- Use a clear front-facing photo with good lighting
- Plain or simple background works best
- Full-body or upper-body photos give accurate results
- Flat-lay garment images work better than model photos
- Upper body garments work best with OOTDiffusion model

---

## Acknowledgements

- [OOTDiffusion](https://github.com/levihsu/OOTDiffusion) — AI virtual try-on model
- [Hugging Face Spaces](https://huggingface.co/spaces) — free AI model hosting
- [FastAPI](https://fastapi.tiangolo.com) — Python backend framework
- [React](https://react.dev) — frontend library
- [Tailwind CSS](https://tailwindcss.com) — utility-first CSS framework
- [Lucide Icons](https://lucide.dev) — icon library

---

## License

MIT License — free to use, modify and distribute.

---

© 2026 FitAI · Virtual Try-On powered by AI · Try before you buy