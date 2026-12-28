old = {"a": 5, "b": 3}
new = {"a": 4, "b": 1}
stop = False
for name in old:
    lost = old[name] - new[name]
    if lost > 1:
        stop = True
    print(name, "lost", lost)
print("stop" if stop else "release")
