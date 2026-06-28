from abc import ABC, abstractmethod
from datetime import datetime
from typing import Generic, TypeVar

from ..models import Card, Deck, Review, User

T = TypeVar("T")


class IRepository(ABC, Generic[T]):
    @abstractmethod
    def get(self, entity_id: int) -> T | None: ...

    @abstractmethod
    def add(self, entity: T) -> T: ...

    @abstractmethod
    def delete(self, entity: T) -> None: ...

    @abstractmethod
    def save(self) -> None: ...


class IUserRepository(IRepository[User], ABC):
    @abstractmethod
    def get_by_email(self, email: str) -> User | None: ...

    @abstractmethod
    def email_exists(self, email: str) -> bool: ...


class IDeckRepository(IRepository[Deck], ABC):
    @abstractmethod
    def list_by_user(self, user_id: int) -> list[Deck]: ...

    @abstractmethod
    def get_owned(self, deck_id: int, user_id: int) -> Deck | None: ...

    @abstractmethod
    def stats_for_user(
        self, user_id: int, now: datetime, deck_id: int | None = None
    ) -> dict[int, tuple[int, int]]: ...


class ICardRepository(IRepository[Card], ABC):
    @abstractmethod
    def list_by_deck(
        self,
        deck_id: int,
        user_id: int,
        page: int = 1,
        per_page: int = 12,
        sort_by: str = "created",
        order: str = "desc",
    ) -> tuple[list[tuple[Card, Review | None]], int]: ...

    @abstractmethod
    def get_owned(self, card_id: int, user_id: int) -> Card | None: ...


class IReviewRepository(IRepository[Review], ABC):
    @abstractmethod
    def get_by_user_and_card(self, user_id: int, card_id: int) -> Review | None: ...

    @abstractmethod
    def list_due(self, user_id: int, now: datetime) -> list[tuple[Review, Card]]: ...

    @abstractmethod
    def list_new_cards(self, user_id: int) -> list[Card]: ...
