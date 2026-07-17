"""Flask application factory.

Wires up the database, CORS, JWT, and registers every blueprint under /api.
"""
from flask import Flask, jsonify
from flask_cors import CORS
from .config import Config
from .extensions import db, jwt


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Allow the Vite dev server (and any configured origin) to call the API.
    CORS(app, supports_credentials=True, origins=["*"])

    db.init_app(app)
    jwt.init_app(app)

    # Register all API blueprints.
    from .routes.auth import bp as auth_bp
    from .routes.profile import bp as profile_bp
    from .routes.skills import bp as skills_bp
    from .routes.mock_interview import bp as mock_bp
    from .routes.aptitude import bp as aptitude_bp
    from .routes.skill_assessment import bp as assessment_bp
    from .routes.hr_interview import bp as hr_bp
    from .routes.technical_interview import bp as tech_bp
    from .routes.resume import bp as resume_bp
    from .routes.dashboard import bp as dashboard_bp
    from .routes.career import bp as career_bp
    from .routes.contact import bp as contact_bp
    from .routes.faq import bp as faq_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(profile_bp, url_prefix="/api/profile")
    app.register_blueprint(skills_bp, url_prefix="/api")
    app.register_blueprint(mock_bp, url_prefix="/api/mock-interview")
    app.register_blueprint(aptitude_bp, url_prefix="/api/aptitude")
    app.register_blueprint(assessment_bp, url_prefix="/api/assessment")
    app.register_blueprint(hr_bp, url_prefix="/api/hr-interview")
    app.register_blueprint(tech_bp, url_prefix="/api/technical-interview")
    app.register_blueprint(resume_bp, url_prefix="/api/resume")
    app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")
    app.register_blueprint(career_bp, url_prefix="/api/career")
    app.register_blueprint(contact_bp, url_prefix="/api/contact")
    app.register_blueprint(faq_bp, url_prefix="/api")

    @app.get("/api/health")
    def health():
        return jsonify(status="ok", service="intervia-ai-backend")

    return app
