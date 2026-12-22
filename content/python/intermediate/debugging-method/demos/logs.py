import logging
import sys

logging.basicConfig(level=logging.DEBUG, format="%(levelname)s %(message)s", stream=sys.stdout)


def total(trips):
    result = 0
    for number, minutes in enumerate(trips, start=1):
        result += minutes
        logging.debug("trip %d: %d minutes, total %d", number, minutes, result)
    return result


logging.info("start")
print(total([12, 30]))
logging.warning("no data for %s", "Pier")
