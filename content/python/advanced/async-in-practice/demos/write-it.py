import asyncio


async def ask(station, tenths):
    await asyncio.sleep(tenths / 10)
    if tenths > 3:
        raise TimeoutError
    return f"{station}: dry"


async def careful(station, tenths, limit):
    async with limit:
        try:
            return await asyncio.wait_for(ask(station, tenths), timeout=0.25)
        except asyncio.TimeoutError:
            return f"{station}: too slow"


async def main():
    limit = asyncio.Semaphore(2)
    jobs = [
        careful("Park", 1, limit),
        careful("Lake", 5, limit),
        careful("Harbour", 2, limit),
    ]
    for answer in await asyncio.gather(*jobs):
        print(answer)


asyncio.run(main())
