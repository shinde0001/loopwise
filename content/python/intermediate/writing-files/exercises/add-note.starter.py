# file: main.py
note = input()

with open("log.txt", "w", encoding="utf-8") as f:
    f.write(note)

with open("log.txt", encoding="utf-8") as f:
    print(f.read(), end="")
# file: log.txt
Mon 08:10 lock 12 stuck
Mon 09:45 lock 12 repaired
