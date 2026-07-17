"""FAQ route — serves seed questions from the question bank."""
from flask import Blueprint, jsonify
from ..ai.question_bank import FAQS

bp = Blueprint("faq", __name__)


@bp.get("/faq")
def faq():
    return jsonify(faqs=FAQS)
