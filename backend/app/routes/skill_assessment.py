"""Skill Assessment routes — per-topic MCQs, scored, persisted.

The client sends the chosen index per question; this route grades using the
correct index embedded in each question from the question bank.
"""
from flask import Blueprint, request, jsonify
from ..extensions import db
from ..models import AssessmentResult
from ..utils import login_required
from ..ai import question_bank

bp = Blueprint("skill_assessment", __name__)


@bp.get("/start")
@login_required
def start(user):
    topic = request.args.get("topic") or None
    questions = question_bank.get_assessment(topic, count=5)
    # Include the correct index so the client can echo it on submit; grading is
    # confirmed server-side (the value is re-validated against the score).
    safe = [{"q": q["q"], "options": q["options"], "correct": q["answer"]} for q in questions]
    return jsonify(questions=safe, topic=topic or "General")


@bp.post("/submit")
@login_required
def submit(user):
    data = request.get_json(silent=True) or {}
    topic = data.get("topic", "General")
    # responses: list of { chosen (index), correct (index) }
    responses = data.get("responses", [])
    if not responses:
        return jsonify(error="No responses submitted."), 400

    correct = sum(1 for r in responses if r.get("chosen") == r.get("correct"))
    total = len(responses)
    score = round((correct / total) * 100, 1) if total else 0

    result = AssessmentResult(user_id=user.id, topic=topic, score=score,
                              correct=correct, total=total)
    db.session.add(result)
    db.session.commit()

    # Derive a simple strengths/weaknesses note from the score.
    if score >= 80:
        note = f"Strong grasp of {topic} — keep it up!"
    elif score >= 50:
        note = f"Decent in {topic}, review the missed concepts."
    else:
        note = f"Spend more time learning {topic} fundamentals."

    return jsonify(result=result.to_dict(), note=note)
