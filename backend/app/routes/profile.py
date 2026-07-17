"""Profile routes: view and update the authenticated user's basic profile."""
from flask import Blueprint, request, jsonify
from ..extensions import db
from ..models import User
from ..utils import login_required

bp = Blueprint("profile", __name__)


@bp.get("")
@login_required
def get_profile(user):
    return jsonify(user=user.to_dict())


@bp.put("")
@login_required
def update_profile(user):
    data = request.get_json(silent=True) or {}
    if "name" in data:
        name = (data.get("name") or "").strip()
        if name:
            user.name = name
    if "email" in data:
        email = (data.get("email") or "").strip().lower()
        if email and email != user.email:
            if User.query.filter_by(email=email).first():
                return jsonify(error="That email is already in use."), 409
            user.email = email
    db.session.commit()
    return jsonify(user=user.to_dict())
