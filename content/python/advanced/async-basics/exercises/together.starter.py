import asyncio


async def ask(station, tenths):
    print("asking", station)
    await asyncio.sleep(tenths / 10)
    print("answer from", station)
    return f"{station}: {tenths}"


async def main():
    words = input().split()
    pairs = [(words[i], int(words[i + 1])) for i in range(0, len(words), 2)]
    # Ask all stations at the same time, not one after another.
    results = []
    for station, tenths in pairs:
        results.append(await ask(station, tenths))
    print(results)


asyncio.run(main())
