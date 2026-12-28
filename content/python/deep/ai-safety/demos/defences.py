# What each defence stops. A stand-in table, to compare the choices of a team.
ATTACKS = ["refund-all", "send-data", "reveal-prompt", "flood"]
STOPS = {
    "allow-list": ["refund-all", "send-data", "reveal-prompt"],
    "person approves money": ["refund-all"],
    "no secret in the prompt": ["reveal-prompt"],
    "limit per member": ["flood"],
    "refuse everything": ["refund-all", "send-data", "reveal-prompt", "flood", "answer"],
}


def report(defences):
    stopped = set()
    for name in defences:
        stopped.update(STOPS[name])
    through = [a for a in ATTACKS if a not in stopped]
    question = "refused" if "answer" in stopped else "answered"
    label = " + ".join(defences) or "none"
    print(f"{label}\n  attacks through: {', '.join(through) or 'none'}; normal question: {question}")


report([])
report(["person approves money"])
report(["allow-list"])
report(["allow-list", "limit per member"])
report(["refuse everything"])
