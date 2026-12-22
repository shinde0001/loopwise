# file: main.py
# ----- for the screen -----
def clean(text):
    return " ".join(text.split()).title()


def heading(text):
    return f"Station {clean(text)}"


# ----- for the names of files -----
def clean(text):
    return "-".join(text.lower().split())


def file_name(text):
    return clean(text) + ".csv"


station = input()
print(heading(station))
print(file_name(station))
