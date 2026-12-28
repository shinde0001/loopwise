# A STAND-IN for one day of the answer log. No member text is kept in it.
log = [
    {"kind": "answer", "words": 31, "ms": 900},
    {"kind": "answer", "words": 44, "ms": 1100},
    {"kind": "declined", "words": 9, "ms": 400},
    {"kind": "error", "words": 0, "ms": 5000},
    {"kind": "answer", "words": 38, "ms": 1000},
    {"kind": "declined", "words": 9, "ms": 380},
    {"kind": "answer", "words": 52, "ms": 1300},
    {"kind": "answer", "words": 29, "ms": 800},
]

total = len(log)
for kind in ["answer", "declined", "error"]:
    count = sum(1 for entry in log if entry["kind"] == kind)
    print(f"{kind:9} {count} of {total} = {100 * count // total}%")
answers = [entry for entry in log if entry["kind"] == "answer"]
print("mean words of an answer:", sum(a["words"] for a in answers) // len(answers))
print("slow requests (over 1200 ms):", sum(1 for entry in log if entry["ms"] > 1200))
