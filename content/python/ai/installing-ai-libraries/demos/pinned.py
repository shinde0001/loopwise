versions = {"numpy": "1.26.4", "pandas": "2.1.0", "scikit-learn": "1.3.2"}

parts = []
for name in sorted(versions):
    parts.append(f"{name}=={versions[name]}")
print("python3 -m pip install " + " ".join(parts))
