"""Shared auth helpers for routes.

`get_current_user` resolves the JWT identity to a User row, or returns None.
Routes call it directly to decide whether to 401 or proceed.
"""
from functools import wraps
from flask import jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from ..models import User


def get_current_user():
    """Return the authenticated User or None (no exception raised)."""
    try:
        verify_jwt_in_request(optional=True)
        uid = get_jwt_identity()
        if uid is None:
            return None
        return User.query.get(uid)
    except Exception:
        return None


def login_required(fn):
    """Decorator: require a valid JWT and inject the user into the view."""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user = get_current_user()
        if not user:
            return jsonify(error="Authentication required. Please log in."), 401
        return fn(user, *args, **kwargs)
    return wrapper
