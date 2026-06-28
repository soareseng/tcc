from flask import jsonify

from ..dtos import DeckCreateInput, DeckUpdateInput
from ..services import IDeckService
from .base import BaseController


class DeckController(BaseController):
    def __init__(self, deck_service: IDeckService):
        self.decks = deck_service

    def list(self):
        decks = self.decks.list_for_user(self.user_id)
        return jsonify(decks=[d.to_dict() for d in decks]), 200

    def create(self):
        deck = self.decks.create(self.user_id, DeckCreateInput.from_dict(self.body()))
        return jsonify(deck=deck.to_dict()), 201

    def get(self, deck_id: int):
        deck = self.decks.get(self.user_id, deck_id)
        return jsonify(deck=deck.to_dict()), 200

    def update(self, deck_id: int):
        deck = self.decks.update(
            self.user_id, deck_id, DeckUpdateInput.from_dict(self.body())
        )
        return jsonify(deck=deck.to_dict()), 200

    def delete(self, deck_id: int):
        self.decks.delete(self.user_id, deck_id)
        return jsonify(message="deck removido"), 200
