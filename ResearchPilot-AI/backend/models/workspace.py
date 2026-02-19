from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database.db import Base


class Workspace(Base):
    __tablename__ = "workspaces"

    # ===============================
    # Primary Key
    # ===============================
    id = Column(Integer, primary_key=True, index=True)

    # ===============================
    # Workspace Info
    # ===============================
    name = Column(String, nullable=False)
    description = Column(String, default="")

    created_at = Column(DateTime, default=datetime.utcnow)

    # ===============================
    # Foreign Key to User
    # ===============================
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    # ===============================
    # Relationships
    # ===============================
    user = relationship("User", back_populates="workspaces")

    papers = relationship(
        "Paper",
        back_populates="workspace",
        cascade="all, delete"
    )

    # ===============================
    # Representation
    # ===============================
    def __repr__(self):
        return f"<Workspace(id={self.id}, name='{self.name}')>"
