from flask import jsonify

from ..dtos import DueListOutput, ReviewInput
from ..services import IReviewService
from .base import BaseController


class ReviewController(BaseController):
    def __init__(self, review_service: IReviewService):
        self.reviews = review_service

    def due(self):
        items = self.reviews.list_due(self.user_id)
        result = DueListOutput(due=items, count=len(items))
        return jsonify(result.to_dict()), 200

    def review(self, card_id: int):
        review = self.reviews.review_card(
            self.user_id, card_id, ReviewInput.from_dict(self.body())
        )
        return jsonify(review=review.to_dict()), 200
