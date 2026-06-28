from datetime import datetime

from sqlalchemy import case, func, or_

from ..models import Card, Deck, Review
from .base import BaseRepository
from .interfaces import IDeckRepository


class DeckRepository(BaseRepository[Deck], IDeckRepository):
    model = Deck

    def list_by_user(self, user_id: int) -> list[Deck]:
        return (
            self.session.query(Deck)
            .filter_by(user_id=user_id)
            .order_by(Deck.created_at.desc())
            .all()
        )

    def get_owned(self, deck_id: int, user_id: int) -> Deck | None:
        return self.session.query(Deck).filter_by(id=deck_id, user_id=user_id).first()

    def stats_for_user(
        self, user_id: int, now: datetime, deck_id: int | None = None
    ) -> dict[int, tuple[int, int]]:
        due_condition = or_(Review.id.is_(None), Review.due_date <= now)
        query = (
            self.session.query(
                Card.deck_id,
                func.count(Card.id),
                func.coalesce(func.sum(case((due_condition, 1), else_=0)), 0),
            )
            .select_from(Card)
            .join(Deck, Deck.id == Card.deck_id)
            .outerjoin(
                Review,
                (Review.card_id == Card.id) & (Review.user_id == user_id),
            )
            .filter(Deck.user_id == user_id)
        )
        if deck_id is not None:
            query = query.filter(Card.deck_id == deck_id)
        query = query.group_by(Card.deck_id)

        return {row[0]: (int(row[1]), int(row[2])) for row in query.all()}
