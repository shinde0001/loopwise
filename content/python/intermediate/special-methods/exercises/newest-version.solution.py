class Version:
    def __init__(self, text):
        parts = text.split(".")
        if len(parts) != 2:
            raise ValueError("two numbers needed")
        self.big = int(parts[0])
        self.small = int(parts[1])

    def __str__(self):
        return f"{self.big}.{self.small}"

    def __lt__(self, other):
        return (self.big, self.small) < (other.big, other.small)


versions = []
count = int(input())
for i in range(count):
    text = input()
    try:
        versions.append(Version(text))
    except ValueError:
        print(f"not a version: {text}")

for version in sorted(versions):
    print(version)
if versions:
    print(f"newest: {max(versions)}")
