from flask import Blueprint, current_app
from flask_jwt_extended import jwt_required

auth_bp = Blueprint("auth", __name__)


@auth_bp.post("/register")
def register():
    return current_app.container.auth_controller.register()


@auth_bp.post("/login")
def login():
    return current_app.container.auth_controller.login()


@auth_bp.get("/me")
@jwt_required()
def me():
    return current_app.container.auth_controller.me()
