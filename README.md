# AgriMind AI — Intelligent Crop Recommendation Platform

**Smart Decisions. Better Harvests.**

AgriMind AI is a full-stack AgriTech decision-support web application that integrates a real trained machine learning model (`agrimind_crop_model.pkl`) via a FastAPI backend and a modern Next.js + TypeScript + Tailwind CSS frontend.

## Project Structure

```text
agrimind-ai/
  backend/
    main.py                # FastAPI application & REST endpoints
    model_service.py       # Safe model loader & real inference service
    schemas.py             # Pydantic request/response schemas
    requirements.txt       # Python backend dependencies
    models/
      agrimind_crop_model.pkl  # Original uploaded trained ML model
  frontend/
    src/
      app/                 # Next.js App Router pages
        page.tsx           # Landing page
        dashboard/         # Analytics overview dashboard
        recommend/         # 7-parameter interactive soil form
        results/           # Prediction results & Top-5 chart
        soil-analysis/     # Radar, bar charts & educational notes
        history/           # Search, filter, sort & delete local records
        reports/           # Printable PDF recommendation report
        settings/          # Live backend status & model metadata
      components/          # Shared UI & layout components
      context/             # Local persistence & backend status provider
      lib/                 # API client, constants, helpers
      types/               # TypeScript definitions
    package.json
  dataset/
    Crop_recommendation.csv
  .gitignore
```

## API Endpoints

- `GET /api/health` — Backend health and model load status
- `GET /api/model-info` — Trained algorithm, feature order, crop classes, `predict_proba` support
- `GET /api/crops` — List of crop classes supported by the model
- `POST /api/recommend` — Real-time prediction from the 7 soil/climate features

Example request:

```json
{
  "N": 90,
  "P": 42,
  "K": 43,
  "temperature": 20.8,
  "humidity": 82,
  "ph": 6.5,
  "rainfall": 202
}
```

## Running Locally

### 1. Start the Backend (FastAPI)

```powershell
cd "c:\crop recommendation\backend"
.\venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

Interactive Swagger docs: `http://127.0.0.1:8000/docs`

### 2. Start the Frontend (Next.js)

```powershell
cd "c:\crop recommendation\frontend"
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables

Frontend (`frontend/.env.local`):
- `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000`

Backend (optional):
- `AGRIMIND_MODEL_PATH` — Custom path to the `.pkl` model file
- `AGRIMIND_CORS_ORIGINS` — Comma-separated allowed CORS origins

## Important Disclaimer

Model confidence reflects the trained classifier's probability estimate for the provided inputs. It is **not** a guarantee of crop yield or cultivation success. Always combine AI decision-support insights with local agronomic guidance and laboratory soil testing.
