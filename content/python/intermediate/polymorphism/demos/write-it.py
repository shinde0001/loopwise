class ScreenNotice:
    def send(self, text):
        print(f"SCREEN: {text}")


class ShortNotice:
    def send(self, text):
        print(f"SMS: {text[:10]}")


def warn_all(channels, text):
    for channel in channels:
        channel.send(text)


warn_all([ScreenNotice(), ShortNotice()], "Station Park is full")
