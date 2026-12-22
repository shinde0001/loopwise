# file: main.py
from stations import *
from exports import *

print(clean("  museum north "))
# file: stations.py
def clean(text):
    return text.strip().title()
# file: exports.py
def clean(text):
    return text.strip().lower().replace(" ", "-")
