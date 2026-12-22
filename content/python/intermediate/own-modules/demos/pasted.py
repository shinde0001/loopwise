def clean(text):
    return text.strip().title()


def price_for(minutes):
    return 100 + 15 * max(0, minutes - 30)


# ----- copied from Priyanka's program -----
def clean(text):
    return text.strip().lower().replace(" ", "-")


print(clean("  museum north "), price_for(40))
