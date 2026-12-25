import asyncio


async def ask(station):
    print("asking", station)
    return f"{station}: dry"


waiting = ask("Park")
print(type(waiting).__name__)
print(asyncio.run(waiting))
