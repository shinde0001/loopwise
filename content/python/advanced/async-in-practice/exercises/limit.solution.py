import asyncio

busy = 0
most = 0


async def ask(station, limit):
    global busy, most
    async with limit:
        busy += 1
        most = max(most, busy)
        await asyncio.sleep(0.05)
        busy -= 1
    return f"{station}: dry"


async def main():
    count, allowed = [int(w) for w in input().split()]
    limit = asyncio.Semaphore(allowed)
    stations = [f"S{n}" for n in range(1, count + 1)]
    answers = await asyncio.gather(*[ask(s, limit) for s in stations])
    print(len(answers), "answers")
    print("most at the same time:", most)


asyncio.run(main())
