from datetime import datetime, timezone

from ..extensions import db


class Card(db.Model):
    __tablename__ = "cards"

    id = db.Column(db.Integer, primary_key=True)
    deck_id = db.Column(
        db.Integer, db.ForeignKey("decks.id", ondelete="CASCADE"), nullable=False
    )

    term = db.Column(db.String(255), nullable=False)

    definition = db.Column(db.Text, nullable=True)
    translation = db.Column(db.Text, nullable=True)
    synonyms = db.Column(db.JSON, nullable=True)
    antonyms = db.Column(db.JSON, nullable=True)
    examples = db.Column(db.JSON, nullable=True)
    image_url = db.Column(db.String(500), nullable=True)

    created_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    deck = db.relationship("Deck", back_populates="cards")
    reviews = db.relationship(
        "Review", back_populates="card", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Card {self.id} {self.term}>"
