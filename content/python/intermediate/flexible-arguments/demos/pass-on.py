def log(*args, **kwargs):
    print("LOG", *args, **kwargs)


log("Harbour", 4)
log("Park", 0, sep=" | ")
log("Market", end=" ... ")
log("done")
