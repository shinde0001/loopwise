def shout(word):
    return word.upper() + "!"


def whisper(word):
    return word.lower() + "..."


styles = {"loud": shout, "quiet": whisper}
chosen = styles["quiet"]
print(chosen("Closing"))
for name, style in styles.items():
    print(name, style("Closing"))
