from .interfaces import IAutomationService


class AutomationService(IAutomationService):
    def generate_card_content(self, term: str, target_lang: str = "pt") -> dict:
        raise NotImplementedError(
            "Automatização de flash cards ainda não implementada."
        )
