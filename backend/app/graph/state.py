from typing import TypedDict

class CRMState(TypedDict):
    user_input: str
    intent: str
    extracted_entities: dict
    result: str
    history: list
