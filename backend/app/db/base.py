from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

# Import all models here for Alembic
from app.models.user import User
from app.models.citizen import Citizen
from app.models.document import Document
from app.models.job import Job
from app.models.education import Education
from app.models.health import HealthRecord
