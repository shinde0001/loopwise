needs = {
    "numpy": [],
    "scipy": ["numpy"],
    "joblib": [],
    "threadpoolctl": [],
    "scikit-learn": ["numpy", "scipy", "joblib", "threadpoolctl"],
    "six": [],
    "python-dateutil": ["six"],
    "pytz": [],
    "tzdata": [],
    "pandas": ["numpy", "python-dateutil", "pytz", "tzdata"],
}


def everything(package, found):
    if package in found:
        return
    found.add(package)
    for other in needs[package]:
        everything(other, found)


found = set()
for package in ["numpy", "pandas", "scikit-learn"]:
    everything(package, found)
print(len(found), "packages")
print(", ".join(sorted(found)))
