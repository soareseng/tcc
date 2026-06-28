from flask import Blueprint, current_app
from flask_jwt_extended import jwt_required

reviews_bp = Blueprint("reviews", __name__)


@reviews_bp.get("/due")
@jwt_required()
def list_due():
    return current_app.container.review_controller.due()


@reviews_bp.post("/<int:card_id>")
@jwt_required()
def review_card(card_id: int):
    return current_app.container.review_controller.review(card_id)
