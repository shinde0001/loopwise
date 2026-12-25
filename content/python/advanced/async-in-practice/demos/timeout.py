import asyncio


async def ask(station, seconds):
    await asyncio.sleep(seconds)
    return f"{station}: dry"


async def careful(station, seconds):
    try:
        return await asyncio.wait_for(ask(station, seconds), timeout=0.2)
    except asyncio.TimeoutError:
        return f"{station}: too slow"


async def main():
    print(await asyncio.gather(careful("Park", 0.1), careful("Lake", 0.5)))


asyncio.run(main())
