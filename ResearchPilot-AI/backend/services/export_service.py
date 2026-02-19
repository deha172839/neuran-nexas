import os
from datetime import datetime
from config import settings

os.makedirs("exports", exist_ok=True)

def generate_report(workspace_id: int, analysis: str, gaps: str):
    timestamp = datetime.utcnow().strftime("%Y%m%d_%H%M%S")
    filename = f"workspace_{workspace_id}_report_{timestamp}.txt"
    file_path = os.path.join("exports", filename)

    content = f"""
ResearchPilot AI Report
Workspace ID: {workspace_id}
Generated At: {timestamp}

========================
RESEARCH ANALYSIS
========================

{analysis}

========================
RESEARCH GAPS
========================

{gaps}

========================
END OF REPORT
========================
"""

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content.strip())

    return file_path
