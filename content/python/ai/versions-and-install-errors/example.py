import sys
import numpy
import pandas
import sklearn


def as_numbers(text):
    return tuple(int(part) for part in text.split(".")[:2])


needs = {"numpy": (1, 21), "pandas": (1, 3), "scikit-learn": (1, 0), "torch": (2, 0)}
have = {
    "numpy": numpy.__version__,
    "pandas": pandas.__version__,
    "scikit-learn": sklearn.__version__,
}
try:
    import torch
    have["torch"] = torch.__version__
except ModuleNotFoundError:
    pass

print("python is 3.9 or newer:", sys.version_info[:2] >= (3, 9))
for name in ["numpy", "pandas", "scikit-learn", "torch"]:
    if name not in have:
        print(f"{name}: not installed")
    elif as_numbers(have[name]) >= needs[name]:
        print(f"{name}: ok")
    else:
        print(f"{name}: too old")
