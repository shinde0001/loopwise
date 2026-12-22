def note(*parts):
    print(type(parts).__name__, parts)


note("Harbour", "open")
note("Park", "bike", 7, "returned")
note()
