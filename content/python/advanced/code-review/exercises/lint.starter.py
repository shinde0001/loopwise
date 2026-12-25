import ast

lines = []
while True:
    line = input()
    if line == "END":
        break
    lines.append(line)
code = "\n".join(lines)

findings = []
# Find the problems here, as pairs of (line number, message).
for number, message in sorted(findings):
    print(f"line {number}: {message}")
if not findings:
    print("no findings")
