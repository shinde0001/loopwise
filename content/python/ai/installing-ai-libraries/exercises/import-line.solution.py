package = input().strip()

if package == "numpy":
    print("import numpy as np")
elif package == "pandas":
    print("import pandas as pd")
elif package == "scikit-learn":
    print("import sklearn")
else:
    print("import " + package.replace("-", "_"))
