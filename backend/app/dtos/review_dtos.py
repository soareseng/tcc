from dataclasses import dataclass
from typing import Any

from ..models import Review
from .base import OutputDTO
from .card_dtos import CardOutput


@dataclass
class ReviewInput:
    quality: Any

    @classmethod
    def from_dict(cls, data: dict) -> "ReviewInput":
        return cls(quality=data.get("quality"))


@dataclass
class ReviewOutput(OutputDTO):
    id: int
    user_id: int
    card_id: int
    ease_factor: float
    interval: int
    repetitions: int
    due_date: str | None
    last_reviewed_at: str | None

    @classmethod
    def from_model(cls, review: Review) -> "ReviewOutput":
        return cls(
            id=review.id,
            user_id=review.user_id,
            card_id=review.card_id,
            ease_factor=review.ease_factor,
            interval=review.interval,
            repetitions=review.repetitions,
            due_date=review.due_date.isoformat() if review.due_date else None,
            last_reviewed_at=(
                review.last_reviewed_at.isoformat() if review.last_reviewed_at else None
            ),
        )


@dataclass
class DueItemOutput(OutputDTO):
    card: CardOutput
    review: ReviewOutput | None


@dataclass
class DueListOutput(OutputDTO):
    due: list[DueItemOutput]
    count: int
