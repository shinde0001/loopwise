line = input()

if "externally-managed-environment" in line:
    print("make a virtual environment")
elif "Permission denied" in line:
    print("install into a virtual environment, not the system")
elif "No matching distribution" in line:
    print("check the name, the internet and the Python version")
elif "requires a different Python" in line:
    print("use a newer Python")
elif "No module named" in line:
    print("install with python3 -m pip into the same Python")
else:
    print("unknown message")
