from dataclasses import dataclass

from ..models import User
from .base import OutputDTO


@dataclass
class RegisterInput:
    name: str | None
    email: str | None
    password: str | None

    @classmethod
    def from_dict(cls, data: dict) -> "RegisterInput":
        return cls(
            name=data.get("name"),
            email=data.get("email"),
            password=data.get("password"),
        )


@dataclass
class LoginInput:
    email: str | None
    password: str | None

    @classmethod
    def from_dict(cls, data: dict) -> "LoginInput":
        return cls(email=data.get("email"), password=data.get("password"))


@dataclass
class UserOutput(OutputDTO):
    id: int
    name: str
    email: str
    created_at: str | None

    @classmethod
    def from_model(cls, user: User) -> "UserOutput":
        return cls(
            id=user.id,
            name=user.name,
            email=user.email,
            created_at=user.created_at.isoformat() if user.created_at else None,
        )


@dataclass
class AuthOutput(OutputDTO):
    user: UserOutput
    access_token: str
