import asyncio


async def weather():
    print("weather: asking")
    await asyncio.sleep(0.2)
    print("weather: answer")
    return "dry"


async def main():
    job = asyncio.create_task(weather())
    print("main: counting bikes meanwhile")
    await asyncio.sleep(0.1)
    print("main: bikes counted")
    print("main: weather is", await job)


asyncio.run(main())
