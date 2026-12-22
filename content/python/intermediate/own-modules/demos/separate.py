# file: main.py
import exports
import stations

name = "  museum north "
print(stations.clean(name))
print(exports.clean(name))
# file: stations.py
def clean(text):
    return text.strip().title()
# file: exports.py
def clean(text):
    return text.strip().lower().replace(" ", "-")
