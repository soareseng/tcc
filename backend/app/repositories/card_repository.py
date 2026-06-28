from sqlalchemy import asc, desc, func

from ..models import Card, Deck, Review
from .base import BaseRepository
from .interfaces import ICardRepository

_SORT_COLUMNS = {
    "created": Card.created_at,
    "term": func.lower(Card.term),
    "last_reviewed": Review.last_reviewed_at,
    "due": Review.due_date,
}


class CardRepository(BaseRepository[Card], ICardRepository):
    model = Card

    def list_by_deck(
        self,
        deck_id: int,
        user_id: int,
        page: int = 1,
        per_page: int = 12,
        sort_by: str = "created",
        order: str = "desc",
    ) -> tuple[list[tuple[Card, Review | None]], int]:
        query = (
            self.session.query(Card, Review)
            .outerjoin(
                Review,
                (Review.card_id == Card.id) & (Review.user_id == user_id),
            )
            .filter(Card.deck_id == deck_id)
        )

        total = query.count()

        column = _SORT_COLUMNS.get(sort_by, Card.created_at)
        ordering = asc(column) if order == "asc" else desc(column)
        if sort_by in ("last_reviewed", "due"):
            ordering = ordering.nulls_last()

        rows = (
            query.order_by(ordering, Card.id.asc())
            .offset((page - 1) * per_page)
            .limit(per_page)
            .all()
        )
        return rows, total

    def get_owned(self, card_id: int, user_id: int) -> Card | None:
        return (
            self.session.query(Card)
            .join(Deck)
            .filter(Card.id == card_id, Deck.user_id == user_id)
            .first()
        )
