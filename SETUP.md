# Project Atlas - Setup Guide

## Prerequisites

- Docker & Docker Compose
- Node.js 18+
- Python 3.11+
- PostgreSQL 15+ (if running locally)

## Quick Start with Docker

```bash
# Clone repo
git clone https://github.com/tanishq9160-hub/project-atlas.git
cd project-atlas

# Create .env file
cp .env.example .env

# Start services
docker-compose up -d

# Access
Frontend: http://localhost:3000
Backend API: http://localhost:8000
API Docs: http://localhost:8000/docs
```

## Local Development

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Database Setup

Postgres with PostGIS is automatically initialized via Docker.

## Next Steps

1. Configure API keys (.env file)
2. Explore `/docs` for API documentation
3. Check dashboard at `http://localhost:3000`
4. Deploy agents in production
