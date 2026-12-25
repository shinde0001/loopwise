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
    results = await asyncio.gather(*jobs, return_exceptions=True)
    good = slow = unknown = 0
    for result in results:
        if isinstance(result, KeyError):
            unknown += 1
            print(f"{result.args[0]}: unknown station")
        elif result.endswith("too slow"):
            slow += 1
            print(result)
        else:
            good += 1
            print(result)
    print(f"{good} answers, {slow} too slow, {unknown} unknown")


asyncio.run(main())
