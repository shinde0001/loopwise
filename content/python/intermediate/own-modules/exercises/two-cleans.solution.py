# file: main.py
import exports
import stations

station = input()
print(stations.heading(station))
print(exports.file_name(station))
# file: stations.py
def clean(text):
    return " ".join(text.split()).title()


def heading(text):
    return f"Station {clean(text)}"
# file: exports.py
def clean(text):
    return "-".join(text.lower().split())


def file_name(text):
    return clean(text) + ".csv"
