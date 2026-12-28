installed = {"numpy": "1.26.4", "pandas": "2.1.0", "scikit-learn": "1.3.2"}

# This is what the command `pip freeze` prints: one pinned line for each package.
for name in sorted(installed):
    print(f"{name}=={installed[name]}")
