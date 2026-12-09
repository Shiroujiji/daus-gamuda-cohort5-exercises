import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Load environment variables from .env file:
load_dotenv()

# PostgreSQL connection details:
DB_USER = "postgres"
DB_PASSWORD = "Sakuradite16"
DB_HOST = "localhost"
DB_PORT = "5432"
DB_NAME = "books_db"

# Database URL with psycopg2 driver:
DATABASE_URL = f"postgresql+psycopg2://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

engine = create_engine(
    DATABASE_URL,
    pool_size=5,
    max_overflow=10,
    pool_timeout=30,
    pool_recycle=1800,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()