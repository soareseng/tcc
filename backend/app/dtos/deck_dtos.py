from dataclasses import dataclass
from typing import Any

from ..models import Deck
from .base import UNSET, OutputDTO, UpdateInputDTO


@dataclass
class DeckCreateInput:
    name: str | None
    description: str | None

    @classmethod
    def from_dict(cls, data: dict) -> "DeckCreateInput":
        return cls(name=data.get("name"), description=data.get("description"))


@dataclass
class DeckUpdateInput(UpdateInputDTO):
    name: Any = UNSET
    description: Any = UNSET

    @classmethod
    def from_dict(cls, data: dict) -> "DeckUpdateInput":
        return cls(
            name=data.get("name", UNSET),
            description=data.get("description", UNSET),
        )


@dataclass
class DeckOutput(OutputDTO):
    id: int
    user_id: int
    name: str
    description: str | None
    created_at: str | None
    card_count: int
    due_count: int

    @classmethod
    def from_model(
        cls,
        deck: Deck,
        card_count: int | None = None,
        due_count: int = 0,
    ) -> "DeckOutput":
        return cls(
            id=deck.id,
            user_id=deck.user_id,
            name=deck.name,
            description=deck.description,
            created_at=deck.created_at.isoformat() if deck.created_at else None,
            card_count=card_count if card_count is not None else len(deck.cards),
            due_count=due_count,
        )
