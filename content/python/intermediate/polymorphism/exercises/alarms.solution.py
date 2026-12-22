class EmptyRule:
    def check(self, free, docks):
        if free == 0:
            return "empty"
        return None


class FullRule:
    def check(self, free, docks):
        if free == docks:
            return "full"
        return None


class LowRule:
    def check(self, free, docks):
        if 0 < free < 3 and free < docks:
            return "running low"
        return None


rules = [EmptyRule(), FullRule(), LowRule()]
count = int(input())
for i in range(count):
    name, free, docks = input().split()
    for rule in rules:
        message = rule.check(int(free), int(docks))
        if message is not None:
            print(f"{name}: {message}")
