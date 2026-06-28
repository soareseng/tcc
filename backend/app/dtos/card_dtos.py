from dataclasses import dataclass
from typing import Any

from ..models import Card
from .base import UNSET, OutputDTO, UpdateInputDTO


@dataclass
class CardCreateInput:
    deck_id: int | None
    term: str | None
    definition: str | None = None
    translation: str | None = None
    synonyms: list | None = None
    antonyms: list | None = None
    examples: list | None = None
    image_url: str | None = None

    @classmethod
    def from_dict(cls, data: dict) -> "CardCreateInput":
        return cls(
            deck_id=data.get("deck_id"),
            term=data.get("term"),
            definition=data.get("definition"),
            translation=data.get("translation"),
            synonyms=data.get("synonyms"),
            antonyms=data.get("antonyms"),
            examples=data.get("examples"),
            image_url=data.get("image_url"),
        )

    def content(self) -> dict:
        fields = (
            "definition",
            "translation",
            "synonyms",
            "antonyms",
            "examples",
            "image_url",
        )
        return {f: getattr(self, f) for f in fields if getattr(self, f) is not None}


@dataclass
class CardUpdateInput(UpdateInputDTO):
    term: Any = UNSET
    definition: Any = UNSET
    translation: Any = UNSET
    synonyms: Any = UNSET
    antonyms: Any = UNSET
    examples: Any = UNSET
    image_url: Any = UNSET

    @classmethod
    def from_dict(cls, data: dict) -> "CardUpdateInput":
        keys = (
            "term",
            "definition",
            "translation",
            "synonyms",
            "antonyms",
            "examples",
            "image_url",
        )
        return cls(**{k: data.get(k, UNSET) for k in keys})


@dataclass
class CardGenerateInput:
    deck_id: int | None
    term: str | None

    @classmethod
    def from_dict(cls, data: dict) -> "CardGenerateInput":
        return cls(deck_id=data.get("deck_id"), term=data.get("term"))


@dataclass
class CardOutput(OutputDTO):
    id: int
    deck_id: int
    term: str
    definition: str | None
    translation: str | None
    synonyms: list
    antonyms: list
    examples: list
    image_url: str | None
    created_at: str | None

    @classmethod
    def from_model(cls, card: Card) -> "CardOutput":
        return cls(
            id=card.id,
            deck_id=card.deck_id,
            term=card.term,
            definition=card.definition,
            translation=card.translation,
            synonyms=card.synonyms or [],
            antonyms=card.antonyms or [],
            examples=card.examples or [],
            image_url=card.image_url,
            created_at=card.created_at.isoformat() if card.created_at else None,
        )
