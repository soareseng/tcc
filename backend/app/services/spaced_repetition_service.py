from datetime import datetime, timedelta, timezone

from ..models import Review
from .interfaces import ISpacedRepetitionService

MIN_EASE_FACTOR = 1.3
FIRST_INTERVAL = 1
SECOND_INTERVAL = 6


class SpacedRepetitionService(ISpacedRepetitionService):
    def schedule(self, review: Review, quality: int) -> Review:
        if review.ease_factor is None:
            review.ease_factor = 2.5
        if review.interval is None:
            review.interval = 0
        if review.repetitions is None:
            review.repetitions = 0

        if quality < 3:
            review.repetitions = 0
            review.interval = FIRST_INTERVAL
        else:
            if review.repetitions == 0:
                review.interval = FIRST_INTERVAL
            elif review.repetitions == 1:
                review.interval = SECOND_INTERVAL
            else:
                review.interval = round(review.interval * review.ease_factor)
            review.repetitions += 1

        review.ease_factor = self._next_ease_factor(review.ease_factor, quality)

        now = datetime.now(timezone.utc)
        review.due_date = now + timedelta(days=review.interval)
        return review

    @staticmethod
    def _next_ease_factor(ease_factor: float, quality: int) -> float:
        updated = ease_factor + (
            0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)
        )
        return max(MIN_EASE_FACTOR, updated)
