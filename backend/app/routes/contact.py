"""Contact form route — stores messages submitted from the contact page."""
from flask import Blueprint, request, jsonify
from ..extensions import db
from ..models import ContactMessage

bp = Blueprint("contact", __name__)


@bp.post("")
def submit():
    data = request.get_json(silent=True) or {}
    first_name = (data.get("first_name") or data.get("firstName") or "").strip()
    last_name = (data.get("last_name") or data.get("lastName") or "").strip()
    email = (data.get("email") or "").strip()
    subject = (data.get("subject") or "").strip()
    message = (data.get("message") or "").strip()

    if not email or not message:
        return jsonify(error="Email and message are required."), 400

    msg = ContactMessage(first_name=first_name, last_name=last_name,
                         email=email, subject=subject, message=message)
    db.session.add(msg)
    db.session.commit()
    return jsonify(message="Message sent successfully!", id=msg.id), 201
