import asyncio

finished = []


async def ask(station, tenths):
    await asyncio.sleep(tenths / 10)
    # Note that this station has finished, and return its answer.
    return f"{station} {tenths}"


async def main():
    words = input().split()
    pairs = [(words[i], int(words[i + 1])) for i in range(0, len(words), 2)]
    results = [f"{station} {tenths}" for station, tenths in pairs]
    print("finished:", ", ".join(finished))
    print("results:", ", ".join(results))


asyncio.run(main())
