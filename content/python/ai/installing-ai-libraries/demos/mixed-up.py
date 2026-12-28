# The name for pip and the name for import are not always the same.
installed_as = "scikit-learn"
imported_as = "sklearn"

print("pip install", installed_as)
print("import", imported_as)
print("same word?", installed_as == imported_as)
