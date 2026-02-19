from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database.db import Base


class User(Base):
    __tablename__ = "users"

    # ===============================
    # Primary Key
    # ===============================
    id = Column(Integer, primary_key=True, index=True)

    # ===============================
    # User Info
    # ===============================
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)

    # ===============================
    # Metadata
    # ===============================
    created_at = Column(DateTime, default=datetime.utcnow)

   
    workspaces = relationship(
        "Workspace",
        back_populates="user",
        cascade="all, delete"
    )

   
    def __repr__(self):
        return f"<User(id={self.id}, email='{self.email}')>"
