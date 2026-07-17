"""AI Mock Interview routes.

Flow:
  GET  /start  -> return a set of questions for a role
  POST /submit -> score the answers, persist an InterviewResult, return feedback
"""
from flask import Blueprint, request, jsonify
from ..extensions import db
from ..models import InterviewResult
from ..utils import login_required
from ..ai import question_bank, scorer

bp = Blueprint("mock_interview", __name__)


@bp.get("/start")
@login_required
def start(user):
    role = request.args.get("role", "default")
    questions = question_bank.get_questions("mock", role, count=5)
    return jsonify(questions=questions, role=role)


@bp.post("/submit")
@login_required
def submit(user):
    data = request.get_json(silent=True) or {}
    role = data.get("role", "default")
    # answers: list of { question, answer, keywords? }
    answers = data.get("answers", [])
    if not answers:
        return jsonify(error="No answers submitted."), 400

    per_answer = [scorer.score_answer(a.get("answer", ""), a.get("keywords"))
                  for a in answers]
    summary = scorer.aggregate_results(per_answer)

    result = InterviewResult(
        user_id=user.id,
        interview_type="mock",
        role=role,
        score=summary["score"],
        confidence=summary["confidence"],
        communication=summary["communication"],
        feedback=summary["feedback"],
    )
    db.session.add(result)
    db.session.commit()

    return jsonify(result=result.to_dict(),
                   details=per_answer,
                   strengths=summary["strengths"],
                   improvements=summary["improvements"])
