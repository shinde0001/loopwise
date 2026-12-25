import asyncio


async def count_bikes(station, seconds):
    await asyncio.sleep(seconds)  # The sensor answers after a while.
    return len(station)


async def main():
    names = ["Harbour", "Park", "Old Mill"]
    counts = await asyncio.gather(
        count_bikes(names[0], 0.2),
        count_bikes(names[1], 0.1),
        count_bikes(names[2], 0.3),
    )
    for name, count in zip(names, counts):
        print(name, count)


asyncio.run(main())
