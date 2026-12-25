import asyncio


async def ask(station, seconds):
    print("asking", station)
    await asyncio.sleep(seconds)
    print("answer from", station)
    return f"{station}: dry"


async def main():
    answers = await asyncio.gather(ask("Harbour", 0.3), ask("Park", 0.1))
    print(answers)


asyncio.run(main())
