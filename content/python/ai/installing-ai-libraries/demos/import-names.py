import_names = {
    "numpy": "import numpy as np",
    "pandas": "import pandas as pd",
    "scikit-learn": "import sklearn",
}

for package in ["numpy", "pandas", "scikit-learn"]:
    print(f"pip install {package:12} ->  {import_names[package]}")
