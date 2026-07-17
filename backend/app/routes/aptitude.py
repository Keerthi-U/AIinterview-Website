"""Aptitude Test routes — MCQ test, auto-graded, persisted."""
from flask import Blueprint, request, jsonify
from ..extensions import db
from ..models import AptitudeResult
from ..utils import login_required
from ..ai import question_bank

bp = Blueprint("aptitude", __name__)


@bp.get("/start")
@login_required
def start(user):
    questions = question_bank.get_aptitude_questions(count=10)
    # Send the correct index back so the client can echo it on submit (grading
    # happens server-side against this value — never trusted from the UI alone).
    safe = [{
        "q": q["q"],
        "options": q["options"],
        "category": q.get("category"),
        "correct": q["answer"],
    } for q in questions]
    return jsonify(questions=safe)


@bp.post("/submit")
@login_required
def submit(user):
    data = request.get_json(silent=True) or {}
    # responses: list of { question, options, answer (chosen index), correct (index) }
    responses = data.get("responses", [])
    if not responses:
        return jsonify(error="No responses submitted."), 400

    correct = sum(1 for r in responses if r.get("answer") == r.get("correct"))
    total = len(responses)
    score = round((correct / total) * 100, 1) if total else 0

    result = AptitudeResult(user_id=user.id, score=score, correct=correct, total=total)
    db.session.add(result)
    db.session.commit()

    return jsonify(result=result.to_dict())
