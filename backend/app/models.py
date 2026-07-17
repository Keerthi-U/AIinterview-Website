"""Database models for INTERVIA AI.

Tables are created automatically on startup (db.create_all()) from run.py.
Switching between MySQL and SQLite needs no change here — SQLAlchemy handles it.
"""
from datetime import datetime
from .extensions import db


class User(db.Model):
    __tablename__ = "users"
    id = db.Column(db.BigInteger, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(180), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    skills = db.relationship("Skill", backref="user", cascade="all, delete-orphan")
    education = db.relationship("Education", backref="user", cascade="all, delete-orphan")
    interview_results = db.relationship("InterviewResult", backref="user", cascade="all, delete-orphan")
    assessment_results = db.relationship("AssessmentResult", backref="user", cascade="all, delete-orphan")
    aptitude_results = db.relationship("AptitudeResult", backref="user", cascade="all, delete-orphan")

    def set_password(self, raw_password):
        from werkzeug.security import generate_password_hash
        self.password_hash = generate_password_hash(raw_password)

    def check_password(self, raw_password):
        from werkzeug.security import check_password_hash
        return check_password_hash(self.password_hash, raw_password)

    def to_dict(self):
        return {"id": self.id, "name": self.name, "email": self.email}


class Skill(db.Model):
    __tablename__ = "skills"
    id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    proficiency = db.Column(db.Integer, default=50)  # 0-100

    def to_dict(self):
        return {"id": self.id, "name": self.name, "proficiency": self.proficiency}


class Education(db.Model):
    __tablename__ = "education"
    id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"), nullable=False)
    degree = db.Column(db.String(180), nullable=False)
    institution = db.Column(db.String(180), nullable=False)
    year = db.Column(db.String(20))

    def to_dict(self):
        return {
            "id": self.id,
            "degree": self.degree,
            "institution": self.institution,
            "year": self.year,
        }


class InterviewResult(db.Model):
    """Stores results from mock / HR / technical interviews."""
    __tablename__ = "interview_results"
    id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"), nullable=False)
    interview_type = db.Column(db.String(40), nullable=False)  # mock | hr | technical
    role = db.Column(db.String(120))
    score = db.Column(db.Float, default=0.0)            # 0-100
    confidence = db.Column(db.Float, default=0.0)       # 0-100
    communication = db.Column(db.Float, default=0.0)    # 0-100
    feedback = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "interview_type": self.interview_type,
            "role": self.role,
            "score": self.score,
            "confidence": self.confidence,
            "communication": self.communication,
            "feedback": self.feedback,
            "created_at": self.created_at.isoformat(),
        }


class AssessmentResult(db.Model):
    """Stores results from skill-assessment (per-topic MCQs)."""
    __tablename__ = "assessment_results"
    id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"), nullable=False)
    topic = db.Column(db.String(120), nullable=False)
    score = db.Column(db.Float, default=0.0)   # 0-100
    total = db.Column(db.Integer, default=0)
    correct = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "topic": self.topic,
            "score": self.score,
            "total": self.total,
            "correct": self.correct,
            "created_at": self.created_at.isoformat(),
        }


class AptitudeResult(db.Model):
    __tablename__ = "aptitude_results"
    id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"), nullable=False)
    score = db.Column(db.Float, default=0.0)   # 0-100
    correct = db.Column(db.Integer, default=0)
    total = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "score": self.score,
            "correct": self.correct,
            "total": self.total,
            "created_at": self.created_at.isoformat(),
        }


class ContactMessage(db.Model):
    __tablename__ = "contact_messages"
    id = db.Column(db.BigInteger, primary_key=True)
    first_name = db.Column(db.String(120))
    last_name = db.Column(db.String(120))
    email = db.Column(db.String(180), nullable=False)
    subject = db.Column(db.String(200))
    message = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "email": self.email,
            "subject": self.subject,
            "message": self.message,
            "created_at": self.created_at.isoformat(),
        }
