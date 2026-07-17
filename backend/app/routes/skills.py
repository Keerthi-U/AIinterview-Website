"""Skills & Education routes — the "upload" feature.

All endpoints require authentication. A user can add/list/delete their skills
and education entries, which feed the career recommendation + dashboard.
"""
from flask import Blueprint, request, jsonify
from ..extensions import db
from ..models import Skill, Education
from ..utils import login_required

bp = Blueprint("skills", __name__)


# ---------------------------------------------------------------------------
# Skills
# ---------------------------------------------------------------------------

@bp.get("/skills")
@login_required
def list_skills(user):
    return jsonify(skills=[s.to_dict() for s in user.skills])


@bp.post("/skills")
@login_required
def add_skill(user):
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    if not name:
        return jsonify(error="Skill name is required."), 400
    proficiency = int(data.get("proficiency", 50))
    proficiency = max(0, min(100, proficiency))

    skill = Skill(user_id=user.id, name=name, proficiency=proficiency)
    db.session.add(skill)
    db.session.commit()
    return jsonify(skill=skill.to_dict()), 201


@bp.delete("/skills/<int:skill_id>")
@login_required
def delete_skill(user, skill_id):
    skill = Skill.query.filter_by(id=skill_id, user_id=user.id).first()
    if not skill:
        return jsonify(error="Skill not found."), 404
    db.session.delete(skill)
    db.session.commit()
    return jsonify(message="Skill deleted.")


# ---------------------------------------------------------------------------
# Education
# ---------------------------------------------------------------------------

@bp.get("/education")
@login_required
def list_education(user):
    return jsonify(education=[e.to_dict() for e in user.education])


@bp.post("/education")
@login_required
def add_education(user):
    data = request.get_json(silent=True) or {}
    degree = (data.get("degree") or "").strip()
    institution = (data.get("institution") or "").strip()
    if not degree or not institution:
        return jsonify(error="Degree and institution are required."), 400
    year = (data.get("year") or "").strip()

    edu = Education(user_id=user.id, degree=degree, institution=institution, year=year)
    db.session.add(edu)
    db.session.commit()
    return jsonify(education=edu.to_dict()), 201


@bp.delete("/education/<int:edu_id>")
@login_required
def delete_education(user, edu_id):
    edu = Education.query.filter_by(id=edu_id, user_id=user.id).first()
    if not edu:
        return jsonify(error="Education entry not found."), 404
    db.session.delete(edu)
    db.session.commit()
    return jsonify(message="Education entry deleted.")
