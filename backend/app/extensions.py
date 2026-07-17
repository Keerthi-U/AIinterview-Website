"""Shared extension instances.

Imported by the app factory and by modules that need access to the ORM / JWT.
"""
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager

db = SQLAlchemy()
jwt = JWTManager()
