from flask import jsonify, request

from ..dtos import CardCreateInput, CardGenerateInput, CardUpdateInput
from ..services import ICardService
from .base import BaseController


class CardController(BaseController):
    def __init__(self, card_service: ICardService):
        self.cards = card_service

    def list(self):
        deck_id = request.args.get("deck_id", type=int)
        page = max(1, request.args.get("page", default=1, type=int) or 1)
        per_page = request.args.get("per_page", default=12, type=int) or 12
        per_page = min(50, max(1, per_page))
        sort_by = request.args.get("sort", default="created")
        order = request.args.get("order", default="desc")
        result = self.cards.list_for_deck(
            self.user_id, deck_id, page, per_page, sort_by, order
        )
        return jsonify(result.to_dict()), 200

    def create(self):
        card = self.cards.create(self.user_id, CardCreateInput.from_dict(self.body()))
        return jsonify(card=card.to_dict()), 201

    def get(self, card_id: int):
        card = self.cards.get(self.user_id, card_id)
        return jsonify(card=card.to_dict()), 200

    def update(self, card_id: int):
        card = self.cards.update(
            self.user_id, card_id, CardUpdateInput.from_dict(self.body())
        )
        return jsonify(card=card.to_dict()), 200

    def delete(self, card_id: int):
        self.cards.delete(self.user_id, card_id)
        return jsonify(message="card removido"), 200

    def generate(self):
        card = self.cards.generate(
            self.user_id, CardGenerateInput.from_dict(self.body())
        )
        return jsonify(card=card.to_dict()), 201
