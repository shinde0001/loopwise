class Version:
    def __init__(self, text):
        self.text = text

    def __str__(self):
        return self.text


versions = []
count = int(input())
for i in range(count):
    versions.append(Version(input()))

for version in versions:
    print(version)
