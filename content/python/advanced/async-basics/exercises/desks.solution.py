import asyncio


async def desk(name, customers):
    for number in range(1, customers + 1):
        print(name, "serves customer", number)
        await asyncio.sleep(0)
    print(name, "is done")


async def main():
    words = input().split()
    desks = [desk(words[i], int(words[i + 1])) for i in range(0, len(words), 2)]
    await asyncio.gather(*desks)


asyncio.run(main())
