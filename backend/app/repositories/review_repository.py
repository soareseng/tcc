from datetime import datetime

from ..models import Card, Deck, Review
from .base import BaseRepository
from .interfaces import IReviewRepository


class ReviewRepository(BaseRepository[Review], IReviewRepository):
    model = Review

    def get_by_user_and_card(self, user_id: int, card_id: int) -> Review | None:
        return (
            self.session.query(Review)
            .filter_by(user_id=user_id, card_id=card_id)
            .first()
        )

    def list_due(self, user_id: int, now: datetime) -> list[tuple[Review, Card]]:
        return (
            self.session.query(Review, Card)
            .join(Card, Review.card_id == Card.id)
            .filter(Review.user_id == user_id, Review.due_date <= now)
            .all()
        )

    def list_new_cards(self, user_id: int) -> list[Card]:
        return (
            self.session.query(Card)
            .join(Deck)
            .outerjoin(
                Review,
                (Review.card_id == Card.id) & (Review.user_id == user_id),
            )
            .filter(Deck.user_id == user_id, Review.id.is_(None))
            .all()
        )
