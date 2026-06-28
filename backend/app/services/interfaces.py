from abc import ABC, abstractmethod

from ..dtos import (
    CardCreateInput,
    CardGenerateInput,
    CardOutput,
    CardPageOutput,
    CardUpdateInput,
    DeckCreateInput,
    DeckOutput,
    DeckUpdateInput,
    DueItemOutput,
    LoginInput,
    RegisterInput,
    ReviewInput,
    ReviewOutput,
    UserOutput,
)
from ..models import Review


class IAuthService(ABC):
    @abstractmethod
    def register(self, data: RegisterInput) -> UserOutput: ...

    @abstractmethod
    def authenticate(self, data: LoginInput) -> UserOutput: ...

    @abstractmethod
    def get_user(self, user_id: int) -> UserOutput: ...


class IDeckService(ABC):
    @abstractmethod
    def list_for_user(self, user_id: int) -> list[DeckOutput]: ...

    @abstractmethod
    def get(self, user_id: int, deck_id: int) -> DeckOutput: ...

    @abstractmethod
    def create(self, user_id: int, data: DeckCreateInput) -> DeckOutput: ...

    @abstractmethod
    def update(
        self, user_id: int, deck_id: int, data: DeckUpdateInput
    ) -> DeckOutput: ...

    @abstractmethod
    def delete(self, user_id: int, deck_id: int) -> None: ...


class ICardService(ABC):
    @abstractmethod
    def list_for_deck(
        self,
        user_id: int,
        deck_id: int | None,
        page: int = 1,
        per_page: int = 12,
        sort_by: str = "created",
        order: str = "desc",
    ) -> CardPageOutput: ...

    @abstractmethod
    def get(self, user_id: int, card_id: int) -> CardOutput: ...

    @abstractmethod
    def create(self, user_id: int, data: CardCreateInput) -> CardOutput: ...

    @abstractmethod
    def update(
        self, user_id: int, card_id: int, data: CardUpdateInput
    ) -> CardOutput: ...

    @abstractmethod
    def delete(self, user_id: int, card_id: int) -> None: ...

    @abstractmethod
    def generate(self, user_id: int, data: CardGenerateInput) -> CardOutput: ...


class IReviewService(ABC):
    @abstractmethod
    def list_due(self, user_id: int) -> list[DueItemOutput]: ...

    @abstractmethod
    def review_card(
        self, user_id: int, card_id: int, data: ReviewInput
    ) -> ReviewOutput: ...


class IAutomationService(ABC):
    @abstractmethod
    def generate_card_content(self, term: str, target_lang: str = "pt") -> dict: ...


class ISpacedRepetitionService(ABC):
    @abstractmethod
    def schedule(self, review: Review, quality: int) -> Review: ...
