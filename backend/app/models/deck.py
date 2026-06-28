from datetime import datetime, timezone

from ..extensions import db


class Deck(db.Model):
    __tablename__ = "decks"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )
    name = db.Column(db.String(120), nullable=False)
    description = db.Column(db.Text, nullable=True)
    created_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    user = db.relationship("User", back_populates="decks")
    cards = db.relationship("Card", back_populates="deck", cascade="all, delete-orphan")

    def __repr__(self) -> str:
        return f"<Deck {self.id} {self.name}>"
