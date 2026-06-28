from sqlalchemy.orm import Session

from .controllers import (
    AuthController,
    CardController,
    DeckController,
    ReviewController,
)
from .repositories import (
    CardRepository,
    DeckRepository,
    ICardRepository,
    IDeckRepository,
    IReviewRepository,
    IUserRepository,
    ReviewRepository,
    UserRepository,
)
from .services import (
    AuthService,
    AutomationService,
    CardService,
    DeckService,
    IAuthService,
    IAutomationService,
    ICardService,
    IDeckService,
    IReviewService,
    ISpacedRepetitionService,
    ReviewService,
    SpacedRepetitionService,
)


class Container:
    def __init__(self, session: Session):
        user_repository: IUserRepository = UserRepository(session)
        deck_repository: IDeckRepository = DeckRepository(session)
        card_repository: ICardRepository = CardRepository(session)
        review_repository: IReviewRepository = ReviewRepository(session)

        automation_service: IAutomationService = AutomationService()
        spaced_repetition_service: ISpacedRepetitionService = SpacedRepetitionService()

        auth_service: IAuthService = AuthService(user_repository)
        deck_service: IDeckService = DeckService(deck_repository)
        card_service: ICardService = CardService(
            card_repository, deck_service, automation_service
        )
        review_service: IReviewService = ReviewService(
            review_repository, card_service, spaced_repetition_service
        )

        self.auth_controller = AuthController(auth_service)
        self.deck_controller = DeckController(deck_service)
        self.card_controller = CardController(card_service)
        self.review_controller = ReviewController(review_service)
