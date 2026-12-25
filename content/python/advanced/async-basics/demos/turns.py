import asyncio


async def desk(name, customers):
    for number in range(1, customers + 1):
        print(name, "serves customer", number)
        await asyncio.sleep(0)
    print(name, "is done")


async def main():
    await asyncio.gather(desk("Hotel", 2), desk("Tours", 3))


asyncio.run(main())
