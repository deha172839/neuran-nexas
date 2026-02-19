from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from database.db import Base


class Paper(Base):
    __tablename__ = "papers"

    # =========================================
    # Primary Key
    # =========================================
    id = Column(Integer, primary_key=True, index=True)

    # =========================================
    # File Information
    # =========================================
    filename = Column(String, nullable=False)
    file_path = Column(String, nullable=False)

    # Optional: store small preview of text
    text_preview = Column(Text, nullable=True)

    # Number of pages
    page_count = Column(Integer, default=0)

    # Upload timestamp
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    # =========================================
    # Foreign Key to Workspace
    # =========================================
    workspace_id = Column(Integer, ForeignKey("workspaces.id"), nullable=False)

    # Relationship back to workspace
    workspace = relationship("Workspace", back_populates="papers")

    # =========================================
    # Optional: String Representation
    # =========================================
    def __repr__(self):
        return f"<Paper(id={self.id}, filename='{self.filename}')>"
