log = []


def answer_member(answer_id, member, question, versions):
    reply = "A refund takes a few days."  # the stand-in for the model
    log.append({"id": answer_id, "member": member, "versions": dict(versions), "question": question})
    return reply


answer_member(101, "M014", "Where is my refund?", {"model": "m-2026-01", "prompt": "p3", "pages": "pages-7"})
answer_member(102, "M020", "My lock is stuck", {"model": "m-2026-01", "prompt": "p3", "pages": "pages-7"})
answer_member(103, "M031", "Close my account", {"model": "m-2026-03", "prompt": "p3", "pages": "pages-8"})


def which(answer_id):
    for entry in log:
        if entry["id"] == answer_id:
            return entry["versions"]
    return None


print(which(102))
print(which(103)["model"], which(103)["pages"])
print(which(999))
