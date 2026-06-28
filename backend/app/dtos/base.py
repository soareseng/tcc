from dataclasses import asdict, dataclass
from typing import Any


class _Unset:
    __slots__ = ()

    def __repr__(self) -> str:
        return "UNSET"

    def __bool__(self) -> bool:
        return False


UNSET: Any = _Unset()


@dataclass
class OutputDTO:
    def to_dict(self) -> dict:
        return asdict(self)


@dataclass
class UpdateInputDTO:
    def changes(self) -> dict:
        return {k: v for k, v in self.__dict__.items() if v is not UNSET}
