wanted = ["numpy", "pandas", "scikit-learn"]

command = "python3 -m pip install " + " ".join(wanted)
print(command)
print(len(wanted), "packages named")
