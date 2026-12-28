text = """numpy==1.26.4
pandas==2.1.0
scikit-learn==1.3.2"""

for line in text.split("\n"):
    name, version = line.split("==")
    print(f"{name} -> version {version}")
