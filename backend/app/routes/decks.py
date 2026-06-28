from flask import Blueprint, current_app
from flask_jwt_extended import jwt_required

decks_bp = Blueprint("decks", __name__)


@decks_bp.get("")
@jwt_required()
def list_decks():
    return current_app.container.deck_controller.list()


@decks_bp.post("")
@jwt_required()
def create_deck():
    return current_app.container.deck_controller.create()


@decks_bp.get("/<int:deck_id>")
@jwt_required()
def get_deck(deck_id: int):
    return current_app.container.deck_controller.get(deck_id)


@decks_bp.put("/<int:deck_id>")
@jwt_required()
def update_deck(deck_id: int):
    return current_app.container.deck_controller.update(deck_id)


@decks_bp.delete("/<int:deck_id>")
@jwt_required()
def delete_deck(deck_id: int):
    return current_app.container.deck_controller.delete(deck_id)
