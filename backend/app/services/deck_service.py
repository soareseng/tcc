from datetime import datetime, timezone

from ..dtos import DeckCreateInput, DeckOutput, DeckUpdateInput
from ..exceptions import NotFoundError, ValidationError
from ..models import Deck
from ..repositories import IDeckRepository
from .interfaces import IDeckService


class DeckService(IDeckService):
    def __init__(self, deck_repository: IDeckRepository):
        self.decks = deck_repository

    def _require_deck(self, user_id: int, deck_id: int) -> Deck:
        deck = self.decks.get_owned(deck_id, user_id)
        if not deck:
            raise NotFoundError("deck não encontrado")
        return deck

    def _output(
        self, deck: Deck, stats: dict[int, tuple[int, int]]
    ) -> DeckOutput:
        card_count, due_count = stats.get(deck.id, (0, 0))
        return DeckOutput.from_model(deck, card_count, due_count)

    def list_for_user(self, user_id: int) -> list[DeckOutput]:
        now = datetime.now(timezone.utc)
        stats = self.decks.stats_for_user(user_id, now)
        return [self._output(d, stats) for d in self.decks.list_by_user(user_id)]

    def get(self, user_id: int, deck_id: int) -> DeckOutput:
        deck = self._require_deck(user_id, deck_id)
        now = datetime.now(timezone.utc)
        stats = self.decks.stats_for_user(user_id, now, deck_id)
        return self._output(deck, stats)

    def create(self, user_id: int, data: DeckCreateInput) -> DeckOutput:
        name = (data.name or "").strip()
        if not name:
            raise ValidationError("name é obrigatório")
        deck = Deck(
            user_id=user_id,
            name=name,
            description=(data.description or "").strip() or None,
        )
        self.decks.add(deck)
        return DeckOutput.from_model(deck)

    def update(self, user_id: int, deck_id: int, data: DeckUpdateInput) -> DeckOutput:
        deck = self._require_deck(user_id, deck_id)
        changes = data.changes()
        if "name" in changes:
            name = (changes["name"] or "").strip()
            if not name:
                raise ValidationError("name não pode ser vazio")
            deck.name = name
        if "description" in changes:
            deck.description = (changes["description"] or "").strip() or None
        self.decks.save()
        now = datetime.now(timezone.utc)
        stats = self.decks.stats_for_user(user_id, deck_id=deck_id, now=now)
        return self._output(deck, stats)

    def delete(self, user_id: int, deck_id: int) -> None:
        self.decks.delete(self._require_deck(user_id, deck_id))
