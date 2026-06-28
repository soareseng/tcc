from flask import Flask, jsonify

from config import Config

from .container import Container
from .exceptions import ApiError
from .extensions import bcrypt, cors, db, jwt, migrate


def create_app(config_class: type[Config] = Config) -> Flask:
    app = Flask(__name__)
    app.config.from_object(config_class)

    _register_extensions(app)

    from . import models

    app.container = Container(db.session)

    _register_blueprints(app)
    _register_error_handlers(app)

    @app.get("/health")
    def health():
        return {"status": "ok"}

    return app


def _register_extensions(app: Flask) -> None:
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    bcrypt.init_app(app)
    cors.init_app(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=True,
    )


def _register_blueprints(app: Flask) -> None:
    from .routes.auth import auth_bp
    from .routes.cards import cards_bp
    from .routes.decks import decks_bp
    from .routes.reviews import reviews_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(decks_bp, url_prefix="/api/decks")
    app.register_blueprint(cards_bp, url_prefix="/api/cards")
    app.register_blueprint(reviews_bp, url_prefix="/api/reviews")


def _register_error_handlers(app: Flask) -> None:
    @app.errorhandler(ApiError)
    def handle_api_error(err: ApiError):
        return jsonify(error=err.message), err.status_code

    @app.errorhandler(NotImplementedError)
    def handle_not_implemented(err: NotImplementedError):
        return jsonify(error=str(err) or "não implementado"), 501

    @app.errorhandler(404)
    def not_found(err):
        return jsonify(error="recurso não encontrado"), 404

    @app.errorhandler(500)
    def server_error(err):
        return jsonify(error="erro interno do servidor"), 500
