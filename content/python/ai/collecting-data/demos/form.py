def make_record(member, months, complaints, source):
    return {
        "member": member,
        "months": months,
        "complaints": complaints,
        "source": source,
    }


a = make_record("M007", 12, 0, "desk")
b = make_record("M008", 30, None, "app")

for record in [a, b]:
    print(record)
