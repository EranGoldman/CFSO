from __future__ import annotations


def create_app(overrides: dict | None = None) -> Flask:
    # Imported here so `cfso.catalog` can load in the Jekyll image, which has no Flask.
    from datetime import timedelta

    from flask import Flask

    from cfso.catalog import load_catalog
    from cfso.config import Settings
    from cfso.db import Session, init_engine
    from cfso.exam import load_bank
    from cfso.mailer import build_mailer
    from cfso.web import bp

    settings = Settings.from_env()
    for key, value in (overrides or {}).items():
        if not hasattr(settings, key):
            raise RuntimeError(f"Unknown setting {key}")
        setattr(settings, key, value)
    settings.validate()

    app = Flask(__name__)
    app.config["SECRET_KEY"] = settings.secret_key
    app.config["SETTINGS"] = settings
    app.config["SESSION_COOKIE_NAME"] = "cfso_session"
    app.config["SESSION_COOKIE_HTTPONLY"] = True
    app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
    app.config["SESSION_COOKIE_SECURE"] = settings.cookie_secure
    app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=14)
    init_engine(settings.database_url)
    app.extensions["mailer"] = build_mailer(settings)
    app.extensions["catalog"] = load_catalog(settings.catalog_path)
    app.extensions["exam_bank"] = load_bank(settings.exam_bank_path)
    app.register_blueprint(bp)

    @app.teardown_appcontext
    def _close_session(_exc=None):
        Session.remove()

    @app.after_request
    def _headers(response):
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "no-referrer"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Cache-Control"] = "no-store"
        return response

    return app
