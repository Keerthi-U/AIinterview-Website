"""Dashboard route — aggregates the authenticated user's real data."""
from collections import OrderedDict
from flask import Blueprint, jsonify
from sqlalchemy import func
from ..extensions import db
from ..models import InterviewResult, AssessmentResult, AptitudeResult
from ..utils import login_required
from ..ai import career_matcher

bp = Blueprint("dashboard", __name__)


@bp.get("")
@login_required
def dashboard(user):
    interviews = user.interview_results
    assessments = user.assessment_results
    aptitudes = user.aptitude_results
    skills = [s.name for s in user.skills]

    interviews_completed = len(interviews)
    avg_confidence = round(sum(i.confidence for i in interviews) / interviews_completed, 1) if interviews_completed else 0
    avg_communication = round(sum(i.communication for i in interviews) / interviews_completed, 1) if interviews_completed else 0
    avg_score = round(sum(i.score for i in interviews) / interviews_completed, 1) if interviews_completed else 0

    # Technical skill proxy = average assessment score.
    avg_technical = round(sum(a.score for a in assessments) / len(assessments), 1) if assessments else 0
    aptitude_score = round(sum(a.score for a in aptitudes) / len(aptitudes), 1) if aptitudes else 0

    # Weekly performance — last 7 days of interview scores (most recent first).
    weekly = []
    for i in interviews[:7][::-1]:
        weekly.append({"date": i.created_at.date().isoformat(), "score": i.score, "type": i.interview_type})

    # Strengths / weaknesses from assessments: high scorers = strengths.
    strengths, weaknesses = [], []
    for a in assessments:
        (strengths if a.score >= 60 else weaknesses).append(f"{a.topic} ({a.score}%)")

    # Career match from saved skills.
    best = career_matcher.best_match(skills)
    career_match_pct = best["job_readiness"] if best else 0
    career_title = best["title"] if best else "Add skills to see match"

    return jsonify({
        "interviews_completed": interviews_completed,
        "confidence_score": avg_confidence,
        "communication_score": avg_communication,
        "technical_score": avg_technical,
        "average_score": avg_score,
        "aptitude_score": aptitude_score,
        "weekly": weekly,
        "strengths": strengths[:4] or ["Take an assessment to see strengths"],
        "weaknesses": weaknesses[:4] or ["Take an assessment to see areas to improve"],
        "career_match": {"percent": career_match_pct, "title": career_title},
        "skills_count": len(skills),
        "recent_interviews": [i.to_dict() for i in interviews[:5]],
    })
