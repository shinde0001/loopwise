# file: main.py
import ast
from pathlib import Path

LAYER = {"fees": 0, "rentals": 1, "storage": 2, "sqlite3": 2, "main": 3}

for name in ["fees", "rentals", "storage"]:
    tree = ast.parse(Path(name + ".py").read_text())
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            used = [alias.name for alias in node.names]
        elif isinstance(node, ast.ImportFrom):
            used = [node.module]
        else:
            continue
        for other in used:
            verdict = "ok" if LAYER[other] <= LAYER[name] else "NOT ALLOWED"
            print(f"{name} imports {other}: {verdict}")
# file: fees.py
import sqlite3


def fee(minutes):
    return 0 if minutes <= 30 else 100 + 10 * (minutes - 30)
# file: rentals.py
from fees import fee


def rent(store, station, minutes):
    store.take_bike(station)
    return fee(minutes)
# file: storage.py
import sqlite3
