from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from config import settings

# =========================================
# Database Engine
# =========================================

engine = create_engine(
    settings.DATABASE_URL,
    connect_args={"check_same_thread": False},  # Required for SQLite
    echo=False
)

# =========================================
# Session Factory
# =========================================

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# =========================================
# Base Class for Models
# =========================================

Base = declarative_base()

# =========================================
# Dependency for FastAPI Routes
# =========================================

def get_db():
    """
    Provides a database session to FastAPI routes.
    Automatically closes session after request.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
