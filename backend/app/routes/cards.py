from flask import Blueprint, current_app
from flask_jwt_extended import jwt_required

cards_bp = Blueprint("cards", __name__)


@cards_bp.get("")
@jwt_required()
def list_cards():
    return current_app.container.card_controller.list()


@cards_bp.post("")
@jwt_required()
def create_card():
    return current_app.container.card_controller.create()


@cards_bp.post("/generate")
@jwt_required()
def generate_card():
    return current_app.container.card_controller.generate()


@cards_bp.get("/<int:card_id>")
@jwt_required()
def get_card(card_id: int):
    return current_app.container.card_controller.get(card_id)


@cards_bp.put("/<int:card_id>")
@jwt_required()
def update_card(card_id: int):
    return current_app.container.card_controller.update(card_id)


@cards_bp.delete("/<int:card_id>")
@jwt_required()
def delete_card(card_id: int):
    return current_app.container.card_controller.delete(card_id)
