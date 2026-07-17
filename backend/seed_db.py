"""Seed a demo account + sample data so the dashboard looks alive immediately.

Run with:  python seed_db.py
Creates (or resets) user demo@intervia.ai / password123 with:
  - 6 skills, 2 education entries
  - several interview / assessment / aptitude results
Safe to re-run: deletes the demo user first if it exists.
"""
from datetime import datetime, timedelta
import random
from app import create_app
from app.extensions import db
from app.models import (User, Skill, Education, InterviewResult,
                        AssessmentResult, AptitudeResult)
from app.ai import question_bank, career_matcher

DEMO_EMAIL = "demo@intervia.ai"
DEMO_PASSWORD = "password123"


def seed():
    app = create_app()
    with app.app_context():
        db.create_all()

        # Reset demo user if present.
        existing = User.query.filter_by(email=DEMO_EMAIL).first()
        if existing:
            db.session.delete(existing)
            db.session.commit()

        user = User(name="Demo User", email=DEMO_EMAIL)
        user.set_password(DEMO_PASSWORD)
        db.session.add(user)
        db.session.commit()

        # Skills
        for name, prof in [("Python", 88), ("SQL", 75), ("JavaScript", 80),
                           ("React", 82), ("DSA", 70), ("Machine Learning", 55)]:
            db.session.add(Skill(user_id=user.id, name=name, proficiency=prof))

        # Education
        db.session.add(Education(user_id=user.id, degree="B.Tech in Computer Science",
                                 institution="State University", year="2024"))
        db.session.add(Education(user_id=user.id, degree="Full Stack Bootcamp",
                                 institution="CodeAcademy", year="2023"))

        # Interview results spread over the last 7 days
        now = datetime.utcnow()
        for i, (itype, score) in enumerate([
            ("mock", 72), ("technical", 85), ("hr", 78),
            ("mock", 64), ("technical", 90), ("mock", 80),
        ]):
            db.session.add(InterviewResult(
                user_id=user.id, interview_type=itype,
                role="Software Engineer" if itype != "hr" else "HR",
                score=score, confidence=score - 5, communication=score + 2,
                feedback=f"{itype.title()} interview session. Score {score}.",
                created_at=now - timedelta(days=6 - i),
            ))

        # Assessments
        for topic, score in [("Python", 88), ("SQL", 72), ("React", 90), ("JavaScript", 65)]:
            db.session.add(AssessmentResult(user_id=user.id, topic=topic, score=score,
                                            correct=int(score / 20), total=5))

        # Aptitude
        db.session.add(AptitudeResult(user_id=user.id, score=80, correct=8, total=10))

        db.session.commit()
        print(f"✅ Demo data seeded. Login: {DEMO_EMAIL} / {DEMO_PASSWORD}")


if __name__ == "__main__":
    seed()
