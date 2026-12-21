# PhishGuard AI

PhishGuard AI checks a URL with a FastAPI and scikit-learn backend. The frontend is hosted on GitHub Pages, and the API runs as a Render web service.

## Deploy the backend to Render

1. In Render, choose **New → Blueprint** and connect this GitHub repository.
2. Render reads `render.yaml` and creates the `mohamed-m-phishguard-api` web service.
3. Wait until the service is live, then open `https://mohamed-m-phishguard-api.onrender.com/health`. It should return `{"status":"ok"}`.
4. If Render assigns a different URL, copy the URL it shows for your service.

## Connect the GitHub Pages frontend

1. Open `frontend/config.js` and set `PHISHGUARD_API_BASE` to the backend's public URL, without a trailing slash. For the Render service above, use `https://mohamed-m-phishguard-api.onrender.com`.
2. Commit and push that change to `main`.
3. In GitHub, open **Settings → Pages** and confirm the site deploys from the `main` branch and `/ (root)`.
4. Open `https://mohamed-mujahith-m.github.io/phishguard-ai/` and scan a URL.

## Run locally

From the repository root, install the backend dependencies and start the API:

```bash
python -m pip install -r backend/requirements.txt
cd backend
python -m uvicorn app:app --reload
```

For local frontend development, serve the repository root with a static file server (for example, VS Code Live Server), then set `frontend/config.js` to `http://127.0.0.1:8000` while testing locally. Restore the Render URL before publishing.

## Project files

- `index.html` and `frontend/`: GitHub Pages frontend
- `backend/`: FastAPI endpoint and saved machine-learning model
- `render.yaml`: Render backend service setup

The first request after an idle period can take longer while a free hosting service wakes up.
