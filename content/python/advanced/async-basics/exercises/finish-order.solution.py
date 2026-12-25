import asyncio

finished = []


async def ask(station, tenths):
    await asyncio.sleep(tenths / 10)
    finished.append(station)
    return f"{station} {tenths}"


async def main():
    words = input().split()
    pairs = [(words[i], int(words[i + 1])) for i in range(0, len(words), 2)]
    jobs = [ask(station, tenths) for station, tenths in pairs]
    results = await asyncio.gather(*jobs)
    print("finished:", ", ".join(finished))
    print("results:", ", ".join(results))


asyncio.run(main())
