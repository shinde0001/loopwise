pages = [
    "How to report a flat tyre",
    "Getting your money back after a wrong charge",
    "Changing the card you pay with",
    "What to do if a bike is stolen",
    "How to end a ride at a full station",
    "Closing your account",
    "Lost property left in a bike basket",
    "Opening hours of the hire desk",
]


def words(text):
    return set(text.lower().replace(",", "").split())


for question in ["my wheel has no air", "there is no free dock to return it"]:
    print(question)
    for page in pages:
        shared = words(question) & words(page)
        if shared:
            print("  ", sorted(shared), page)
