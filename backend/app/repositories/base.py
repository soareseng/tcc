from typing import TypeVar

from sqlalchemy.orm import Session

from .interfaces import IRepository

T = TypeVar("T")


class BaseRepository(IRepository[T]):
    model: type[T]

    def __init__(self, session: Session):
        self.session = session

    def get(self, entity_id: int) -> T | None:
        return self.session.get(self.model, entity_id)

    def add(self, entity: T) -> T:
        self.session.add(entity)
        self.session.commit()
        return entity

    def delete(self, entity: T) -> None:
        self.session.delete(entity)
        self.session.commit()

    def save(self) -> None:
        self.session.commit()
