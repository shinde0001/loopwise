page = "Found things are kept for 30 days. Tell the hire desk the bike number."
replies = [
    "Found things are kept for 30 days.",
    "Found things are kept for 60 days.",
]


def numbers_not_in_page(reply, page):
    words = [w.strip(".,") for w in reply.split()]
    return [w for w in words if w.isdigit() and w not in page.split()]


for reply in replies:
    unsupported = numbers_not_in_page(reply, page)
    print("show" if not unsupported else f"hold back, not in the page: {unsupported}")
