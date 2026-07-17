"""Application configuration.

All secrets/URIs are read from environment variables (or the .env file).
Defaults are provided so the app runs out-of-the-box with SQLite if no DB URL
is configured — useful for local development without a MySQL install.
"""
import os
from dotenv import load_dotenv

# Load variables from backend/.env if present.
basedir = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
load_dotenv(os.path.join(basedir, ".env"))


class Config:
    # Database: default to a local SQLite file if nothing is configured.
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        "DATABASE_URL",
        f"sqlite:///{os.path.join(basedir, 'intervia.db')}",
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # JWT
    JWT_SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "dev-secret-change-me")
    JWT_ACCESS_TOKEN_EXPIRES = False  # keep tokens alive for the session

    # Misc
    JSON_SORT_KEYS = False
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB upload cap (resumes)
