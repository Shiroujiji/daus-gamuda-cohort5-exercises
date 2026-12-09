from sqlalchemy import Column, Float, Integer, String

from database import Base


class Book(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    author = Column(String(100), nullable=False)
    genre = Column(String(50), nullable=False, default="Other")
    price = Column(Float, nullable=False, default=0.0)
    year = Column(Integer, nullable=True)
