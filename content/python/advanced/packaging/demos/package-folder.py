# file: main.py
import importlib
from pathlib import Path

folder = Path("bikehire")
folder.mkdir()
(folder / "__init__.py").write_text('__version__ = "1.4.2"\nfrom .fees import fee\n')
(folder / "fees.py").write_text("def fee(minutes):\n    return 0 if minutes <= 30 else 100 + 10 * (minutes - 30)\n")
importlib.invalidate_caches()

import bikehire
import bikehire.fees

print(bikehire.__version__)
print(bikehire.fee(45), bikehire.fees.fee(45))
print(sorted(p.name for p in folder.iterdir() if p.suffix == ".py"))
