from dataclasses import dataclass

from .base import OutputDTO
from .card_dtos import CardOutput
from .review_dtos import ReviewOutput


@dataclass
class CardWithReviewOutput(OutputDTO):
    card: CardOutput
    review: ReviewOutput | None


@dataclass
class PaginationOutput(OutputDTO):
    page: int
    per_page: int
    total: int
    total_pages: int


@dataclass
class CardPageOutput(OutputDTO):
    cards: list[CardWithReviewOutput]
    pagination: PaginationOutput
