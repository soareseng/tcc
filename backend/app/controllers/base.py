from flask import request
from flask_jwt_extended import get_jwt_identity


class BaseController:
    @property
    def user_id(self) -> int:
        return int(get_jwt_identity())

    @staticmethod
    def body() -> dict:
        return request.get_json(silent=True) or {}
