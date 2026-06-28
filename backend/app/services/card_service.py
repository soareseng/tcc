import math

from ..dtos import (
    CardCreateInput,
    CardGenerateInput,
    CardOutput,
    CardPageOutput,
    CardUpdateInput,
    CardWithReviewOutput,
    PaginationOutput,
    ReviewOutput,
)
from ..exceptions import NotFoundError, ValidationError
from ..models import Card
from ..repositories import ICardRepository
from .interfaces import IAutomationService, ICardService, IDeckService

_TEXT_FIELDS = ("definition", "translation", "image_url")
_LIST_FIELDS = ("synonyms", "antonyms", "examples")


class CardService(ICardService):
    def __init__(
        self,
        card_repository: ICardRepository,
        deck_service: IDeckService,
        automation_service: IAutomationService,
    ):
        self.cards = card_repository
        self.decks = deck_service
        self.automation = automation_service

    def _ensure_deck(self, user_id: int, deck_id: int) -> None:
        self.decks.get(user_id, deck_id)

    def _require_card(self, user_id: int, card_id: int) -> Card:
        card = self.cards.get_owned(card_id, user_id)
        if not card:
            raise NotFoundError("card não encontrado")
        return card

    @staticmethod
    def _apply_content(card: Card, content: dict) -> None:
        for field in _TEXT_FIELDS:
            if field in content:
                value = content.get(field)
                card_value = value.strip() if isinstance(value, str) else value
                setattr(card, field, card_value)
        for field in _LIST_FIELDS:
            if field in content:
                value = content.get(field)
                setattr(card, field, value if isinstance(value, list) else [])

    def list_for_deck(
        self,
        user_id: int,
        deck_id: int | None,
        page: int = 1,
        per_page: int = 12,
        sort_by: str = "created",
        order: str = "desc",
    ) -> CardPageOutput:
        if not deck_id:
            raise ValidationError("deck_id é obrigatório")
        self._ensure_deck(user_id, deck_id)

        rows, total = self.cards.list_by_deck(
            deck_id, user_id, page, per_page, sort_by, order
        )
        cards = [
            CardWithReviewOutput(
                card=CardOutput.from_model(card),
                review=ReviewOutput.from_model(review) if review else None,
            )
            for card, review in rows
        ]
        total_pages = max(1, math.ceil(total / per_page))
        return CardPageOutput(
            cards=cards,
            pagination=PaginationOutput(
                page=page,
                per_page=per_page,
                total=total,
                total_pages=total_pages,
            ),
        )

    def get(self, user_id: int, card_id: int) -> CardOutput:
        return CardOutput.from_model(self._require_card(user_id, card_id))

    def create(self, user_id: int, data: CardCreateInput) -> CardOutput:
        term = (data.term or "").strip()
        if not data.deck_id:
            raise ValidationError("deck_id é obrigatório")
        if not term:
            raise ValidationError("term é obrigatório")
        self._ensure_deck(user_id, data.deck_id)

        card = Card(deck_id=data.deck_id, term=term)
        self._apply_content(card, data.content())
        self.cards.add(card)
        return CardOutput.from_model(card)

    def update(self, user_id: int, card_id: int, data: CardUpdateInput) -> CardOutput:
        card = self._require_card(user_id, card_id)
        changes = data.changes()
        if "term" in changes:
            term = (changes["term"] or "").strip()
            if not term:
                raise ValidationError("term não pode ser vazio")
            card.term = term
        self._apply_content(card, changes)
        self.cards.save()
        return CardOutput.from_model(card)

    def delete(self, user_id: int, card_id: int) -> None:
        self.cards.delete(self._require_card(user_id, card_id))

    def generate(self, user_id: int, data: CardGenerateInput) -> CardOutput:
        term = (data.term or "").strip()
        if not data.deck_id:
            raise ValidationError("deck_id é obrigatório")
        if not term:
            raise ValidationError("term é obrigatório")
        self._ensure_deck(user_id, data.deck_id)

        content = self.automation.generate_card_content(term)
        card = Card(deck_id=data.deck_id, term=term)
        self._apply_content(card, content)
        self.cards.add(card)
        return CardOutput.from_model(card)
