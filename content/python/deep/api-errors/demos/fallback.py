# file: main.py
from flaky import FlakyService, ServiceError

RETRY = [429, 500, 504, 529]


def ask_with_retry(service, question, tries=4):
    delay = 1
    for attempt in range(1, tries + 1):
        try:
            return service.ask(question)
        except ServiceError as error:
            if error.status not in RETRY or attempt == tries:
                raise
            pause = delay if error.retry_after is None else error.retry_after
            print(f"  error {error.status}, wait {pause} s")
            # A real program would call time.sleep(pause) here.
            delay *= 2


PAGE = "Help page: Getting your money back after a wrong charge"


def answer_member(service, question):
    try:
        return ask_with_retry(service, question, tries=3)
    except ServiceError as error:
        print(f"  log: gave up, status {error.status}")
        return "I cannot write an answer now. " + PAGE


print(answer_member(FlakyService("ok"), "Refund?"))
print(answer_member(FlakyService("500", "500", "500"), "Refund?"))
# file: flaky.py
"""A STAND-IN for a rented model that fails when we tell it to.
No AI, no internet, no key. A real service fails when you do not expect it."""


class ServiceError(Exception):
    def __init__(self, status, retry_after=None):
        super().__init__(f"the service answered with error {status}")
        self.status = status
        self.retry_after = retry_after


class FlakyService:
    """Each call takes the next item of the script: "ok" or an error number.
    "429:7" is error 429 with the advice to wait 7 seconds."""

    def __init__(self, *script):
        self.script = list(script)
        self.calls = 0

    def ask(self, question):
        self.calls += 1
        item = self.script.pop(0) if self.script else "ok"
        if item == "ok":
            return "A refund takes a few days."
        status, _, seconds = item.partition(":")
        raise ServiceError(int(status), int(seconds) if seconds else None)
