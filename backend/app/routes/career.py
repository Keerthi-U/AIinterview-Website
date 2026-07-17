"""Career recommendation routes.

Uses the authenticated user's saved skills to compute ranked career matches.
"""
from flask import Blueprint, request, jsonify
from ..utils import login_required
from ..ai import career_matcher

bp = Blueprint("career", __name__)


@bp.get("")
def recommend():
    # Public endpoint: if authenticated, use saved skills; else allow ?skills=.
    from ..utils import get_current_user
    user = get_current_user()

    skills = []
    if user:
        skills = [s.name for s in user.skills]

    # Allow explicit override/addition via query string (comma-separated).
    qs_skills = request.args.get("skills")
    if qs_skills:
        skills = skills + [s.strip() for s in qs_skills.split(",") if s.strip()]

    recommendations = career_matcher.recommend(skills, limit=6)
    best = career_matcher.best_match(skills)
    return jsonify(recommendations=recommendations,
                   best_match=best,
                   skills_used=skills)


@bp.get("/best")
@login_required
def best(user):
    skills = [s.name for s in user.skills]
    return jsonify(best_match=career_matcher.best_match(skills))
