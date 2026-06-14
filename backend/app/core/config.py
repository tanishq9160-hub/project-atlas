from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://atlas_user:atlas_password@localhost:5432/atlas_db"
    REDIS_URL: str = "redis://localhost:6379"
    OPENAI_API_KEY: Optional[str] = None
    MAPBOX_TOKEN: Optional[str] = None
    DEBUG: bool = True
    PROJECT_NAME: str = "Project Atlas"
    API_V1_STR: str = "/api/v1"
    
    class Config:
        env_file = ".env"

settings = Settings()