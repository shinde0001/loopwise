import asyncio

busy = 0
most = 0


async def ask(station):
    global busy, most
    busy += 1
    most = max(most, busy)
    await asyncio.sleep(0.1)
    busy -= 1
    return f"{station}: dry"


async def main():
    stations = [f"S{n}" for n in range(1, 101)]
    answers = await asyncio.gather(*[ask(s) for s in stations])
    print(len(answers), "answers")
    print("most at the same time:", most)


asyncio.run(main())
