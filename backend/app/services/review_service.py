from datetime import datetime, timezone

from ..dtos import CardOutput, DueItemOutput, ReviewInput, ReviewOutput
from ..exceptions import ValidationError
from ..models import Review
from ..repositories import IReviewRepository
from .interfaces import ICardService, IReviewService, ISpacedRepetitionService


class ReviewService(IReviewService):
    def __init__(
        self,
        review_repository: IReviewRepository,
        card_service: ICardService,
        spaced_repetition_service: ISpacedRepetitionService,
    ):
        self.reviews = review_repository
        self.cards = card_service
        self.spaced_repetition = spaced_repetition_service

    def list_due(self, user_id: int) -> list[DueItemOutput]:
        now = datetime.now(timezone.utc)
        items = [
            DueItemOutput(
                card=CardOutput.from_model(card),
                review=ReviewOutput.from_model(review),
            )
            for review, card in self.reviews.list_due(user_id, now)
        ]
        items += [
            DueItemOutput(card=CardOutput.from_model(card), review=None)
            for card in self.reviews.list_new_cards(user_id)
        ]
        return items

    def review_card(
        self, user_id: int, card_id: int, data: ReviewInput
    ) -> ReviewOutput:
        self.cards.get(user_id, card_id)
        quality = data.quality
        if not isinstance(quality, int) or not 0 <= quality <= 5:
            raise ValidationError("quality deve ser um inteiro entre 0 e 5")

        review = self.reviews.get_by_user_and_card(user_id, card_id)
        if review is None:
            review = Review(user_id=user_id, card_id=card_id)

        self.spaced_repetition.schedule(review, quality)
        review.last_reviewed_at = datetime.now(timezone.utc)
        self.reviews.add(review)
        return ReviewOutput.from_model(review)
