import asyncio


async def ask(station, seconds):
    print("asking", station)
    await asyncio.sleep(seconds)
    print("answer from", station)


async def main():
    await ask("Harbour", 0.3)
    await ask("Park", 0.1)


asyncio.run(main())
