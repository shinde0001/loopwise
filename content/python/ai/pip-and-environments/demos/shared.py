# One shared place for every project: the second install replaces the first.
shared = {}

shared["numpy"] = "1.21.0"
print("old project needs numpy 1.21.0, shared has", shared["numpy"])
shared["numpy"] = "1.26.4"
print("new project installs numpy 1.26.4, shared has", shared["numpy"])
print("the old project now runs with", shared["numpy"])
