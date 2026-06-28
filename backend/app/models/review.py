from datetime import datetime, timezone

from ..extensions import db


class Review(db.Model):
    __tablename__ = "reviews"
    __table_args__ = (
        db.UniqueConstraint("user_id", "card_id", name="uq_review_user_card"),
    )

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )
    card_id = db.Column(
        db.Integer, db.ForeignKey("cards.id", ondelete="CASCADE"), nullable=False
    )

    ease_factor = db.Column(db.Float, nullable=False, default=2.5)
    interval = db.Column(db.Integer, nullable=False, default=0)
    repetitions = db.Column(db.Integer, nullable=False, default=0)

    due_date = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
        index=True,
    )
    last_reviewed_at = db.Column(db.DateTime(timezone=True), nullable=True)

    user = db.relationship("User", back_populates="reviews")
    card = db.relationship("Card", back_populates="reviews")

    def __repr__(self) -> str:
        return f"<Review user={self.user_id} card={self.card_id} due={self.due_date}>"
