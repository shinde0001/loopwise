KNOWN = ["requests", "folium", "pandas", "python-dateutil"]


def one_missing(text):
    return [text[:i] + text[i + 1:] for i in range(len(text))]


def looks_like(name, known):
    return sorted(name) == sorted(known) or name in one_missing(known)


name = input().strip().lower().replace("_", "-")
similar = [known for known in KNOWN if looks_like(name, known)]
if name in KNOWN:
    print(f"{name}: known")
elif similar:
    print(f"{name}: careful, did you mean {similar[0]}?")
else:
    print(f"{name}: unknown, check it by hand")
