from email_validator import EmailNotValidError, validate_email

from ..dtos import LoginInput, RegisterInput, UserOutput
from ..exceptions import (
    ConflictError,
    NotFoundError,
    UnauthorizedError,
    ValidationError,
)
from ..models import User
from ..repositories import IUserRepository
from .interfaces import IAuthService


class AuthService(IAuthService):
    def __init__(self, user_repository: IUserRepository):
        self.users = user_repository

    def register(self, data: RegisterInput) -> UserOutput:
        name = (data.name or "").strip()
        email = (data.email or "").strip().lower()
        password = data.password or ""

        if not name or not email or not password:
            raise ValidationError("name, email e password são obrigatórios")
        if len(password) < 6:
            raise ValidationError("password deve ter ao menos 6 caracteres")
        try:
            validate_email(email, check_deliverability=False)
        except EmailNotValidError:
            raise ValidationError("email inválido")
        if self.users.email_exists(email):
            raise ConflictError("email já cadastrado")

        user = User(name=name, email=email)
        user.set_password(password)
        self.users.add(user)
        return UserOutput.from_model(user)

    def authenticate(self, data: LoginInput) -> UserOutput:
        email = (data.email or "").strip().lower()
        password = data.password or ""
        if not email or not password:
            raise ValidationError("email e password são obrigatórios")

        user = self.users.get_by_email(email)
        if not user or not user.check_password(password):
            raise UnauthorizedError("credenciais inválidas")
        return UserOutput.from_model(user)

    def get_user(self, user_id: int) -> UserOutput:
        user = self.users.get(user_id)
        if not user:
            raise NotFoundError("usuário não encontrado")
        return UserOutput.from_model(user)
