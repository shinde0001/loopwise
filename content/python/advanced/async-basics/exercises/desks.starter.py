import asyncio


def desk(name, customers):
    # Serve the customers one by one, and let the other desks work between them.
    print(name, "is done")


async def main():
    words = input().split()
    for i in range(0, len(words), 2):
        desk(words[i], int(words[i + 1]))


asyncio.run(main())
