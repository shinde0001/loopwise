import asyncio


async def ask(station):
    await asyncio.sleep(0.1)
    if station == "Atlantis":
        raise KeyError(station)
    return f"{station}: dry"


async def main():
    jobs = [ask("Park"), ask("Atlantis"), ask("Lake")]
    results = await asyncio.gather(*jobs, return_exceptions=True)
    for result in results:
        if isinstance(result, Exception):
            print("failed:", repr(result))
        else:
            print(result)


asyncio.run(main())
