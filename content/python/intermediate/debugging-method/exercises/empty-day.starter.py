def average(minutes: list[int]) -> float:
    return sum(minutes) / len(minutes)


def station_line(name: str, text: str) -> str:
    minutes = [int(part) for part in text.split()]
    return f"{name}: {average(minutes):.1f}"


for _ in range(int(input())):
    name = input()
    print(station_line(name, input()))
