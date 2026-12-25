import asyncio
import time


async def ask(station):
    await asyncio.sleep(0.2)  # Waiting for the station to answer.
    return 1


async def main():
    start = time.monotonic()
    answers = await asyncio.gather(*[ask(n) for n in range(1000)])
    print(sum(answers), "answers")
    print("in less than one second:", time.monotonic() - start < 1)


asyncio.run(main())
