import asyncio
import time


async def desk(name):
    print(name, "starts")
    time.sleep(0.2)  # Wrong here: this stops the whole event loop.
    print(name, "ends")


async def main():
    start = time.monotonic()
    await asyncio.gather(desk("Hotel"), desk("Tours"))
    print("took at least 0.4 seconds:", time.monotonic() - start >= 0.4)


asyncio.run(main())
