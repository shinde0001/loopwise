import sys

rule, examples, cheap, explain, watched = [w == "yes" for w in sys.stdin.read().split()]
if rule:
    print("code")
elif not examples:
    print("examples")
elif not cheap:
    print("person")
elif explain:
    print("explain")
elif not watched:
    print("watch")
else:
    print("ai")
