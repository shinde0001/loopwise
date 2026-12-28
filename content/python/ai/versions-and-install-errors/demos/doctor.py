advice = {
    "externally-managed-environment": "make a virtual environment, and install into it",
    "No matching distribution": "check the name, the internet, and the Python version",
    "Permission denied": "you are writing to the system place: use a virtual environment",
    "No module named": "the library is missing for THIS Python: use python3 -m pip",
}

message = "ERROR: Could not install packages due to an OSError: [Errno 13] Permission denied"
for key in advice:
    if key in message:
        print(key, "->", advice[key])
