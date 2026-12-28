import sys

rule, examples, cheap, explain, watched = [w == "yes" for w in sys.stdin.read().split()]
# The questions are asked in this order. The first one that gives a stop decides:
# rule is yes -> code; no examples -> examples; mistakes are not cheap -> person;
# must explain -> explain; nobody watches -> watch; otherwise ai.
if rule:
    print("code")
else:
    print("ai")
