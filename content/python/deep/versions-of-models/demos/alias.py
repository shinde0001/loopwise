# A STAND-IN for a provider's list of names. The names are made up.
names = {
    "help-model": "help-model-2026-01",
    "help-model-2026-01": "help-model-2026-01",
}

for day in [1, 20, 21, 40]:
    if day == 21:
        # The provider moves the short name to a newer model. The dated name stays.
        names["help-model"] = "help-model-2026-03"
    print("day", day, "short name ->", names["help-model"], "| dated name ->", names["help-model-2026-01"])
