from flask import jsonify
from flask_jwt_extended import create_access_token

from ..dtos import AuthOutput, LoginInput, RegisterInput
from ..services import IAuthService
from .base import BaseController


class AuthController(BaseController):
    def __init__(self, auth_service: IAuthService):
        self.auth = auth_service

    def register(self):
        user = self.auth.register(RegisterInput.from_dict(self.body()))
        return jsonify(self._auth_payload(user)), 201

    def login(self):
        user = self.auth.authenticate(LoginInput.from_dict(self.body()))
        return jsonify(self._auth_payload(user)), 200

    def me(self):
        user = self.auth.get_user(self.user_id)
        return jsonify(user=user.to_dict()), 200

    @staticmethod
    def _auth_payload(user) -> dict:
        token = create_access_token(identity=str(user.id))
        return AuthOutput(user=user, access_token=token).to_dict()
