import asyncio


async def ask(station, tenths):
    await asyncio.sleep(tenths / 10)
    return f"{station}: dry"


async def careful(station, tenths):
    try:
        return await asyncio.wait_for(ask(station, tenths), timeout=0.25)
    except asyncio.TimeoutError:
        return f"{station}: too slow"


async def main():
    words = input().split()
    jobs = [careful(words[i], int(words[i + 1])) for i in range(0, len(words), 2)]
    for answer in await asyncio.gather(*jobs):
        print(answer)


asyncio.run(main())
