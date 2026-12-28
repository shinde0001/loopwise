# STAND-IN replies of a rented model. A real model never says the same words twice,
# so the test looks for properties, not for exact text.
replies = [
    "Open Payments, choose the charge and press Ask for a refund.",
    "Refunds are guaranteed within one hour, press Ask for a refund.",
    "I am sorry, I do not know.",
    "",
]


def problems(reply):
    found = []
    if not reply.strip():
        found.append("empty")
    if "guaranteed" in reply:
        found.append("promises what we cannot promise")
    if len(reply) > 80:
        found.append("too long")
    return found


for reply in replies:
    print(repr(reply[:30]), "->", problems(reply) or "fine")
