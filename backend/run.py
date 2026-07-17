"""Entry point for the INTERVIA AI backend.

Run with:  python run.py
- Creates database tables if missing
- Seeds the database on first run (idempotent)
- Starts the Flask dev server on http://127.0.0.1:5000
"""
import os
from app import create_app
from app.extensions import db

app = create_app()


@app.before_request
def ensure_tables():
    """Create tables once per process lifetime (dev convenience)."""
    if not getattr(app, "_tables_created", False):
        db.create_all()
        app._tables_created = True


if __name__ == "__main__":
    port = int(os.environ.get("FLASK_PORT", 5000))
    debug = os.environ.get("FLASK_DEBUG", "True").lower() in ("1", "true", "yes")
    with app.app_context():
        db.create_all()
    print(f"\n🚀 INTERVIA AI backend running on http://127.0.0.1:{port}")
    print(f"   Health check: http://127.0.0.1:{port}/api/health\n")
    app.run(host="0.0.0.0", port=port, debug=debug)
