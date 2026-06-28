from ..models import User
from .base import BaseRepository
from .interfaces import IUserRepository


class UserRepository(BaseRepository[User], IUserRepository):
    model = User

    def get_by_email(self, email: str) -> User | None:
        return self.session.query(User).filter_by(email=email).first()

    def email_exists(self, email: str) -> bool:
        return self.session.query(User.id).filter_by(email=email).first() is not None
