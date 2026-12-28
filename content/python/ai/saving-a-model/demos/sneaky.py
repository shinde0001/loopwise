import pickle


class Sneaky:
    def __reduce__(self):
        return (print, ("this line ran while the file was loading",))


data = pickle.dumps(Sneaky())
print("file written, nothing has happened yet")
pickle.loads(data)
print("loaded")
