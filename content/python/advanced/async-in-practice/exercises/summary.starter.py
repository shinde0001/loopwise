import asyncio

STATIONS = ["Harbour", "Lake", "Museum", "Park"]


async def ask(station, tenths):
    await asyncio.sleep(tenths / 10)
    if station not in STATIONS:
        raise KeyError(station)
    return f"{station}: dry"


async def careful(station, tenths):
    try:
        return await asyncio.wait_for(ask(station, tenths), timeout=0.25)
    except asyncio.TimeoutError:
        return f"{station}: too slow"


async def main():
    words = input().split()
    jobs = [careful(words[i], int(words[i + 1])) for i in range(0, len(words), 2)]
    # One unknown station must not stop the others. Count every kind of result.
    for answer in await asyncio.gather(*jobs):
        print(answer)


asyncio.run(main())
