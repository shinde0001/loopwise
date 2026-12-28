environments = {}


def create(name):
    environments[name] = {}


def install(name, package, version):
    environments[name][package] = version


def show(name):
    packages = environments[name]
    if not packages:
        return f"{name}: nothing installed"
    parts = [f"{p} {packages[p]}" for p in sorted(packages)]
    return f"{name}: " + ", ".join(parts)


create("old-project")
create("new-project")
create("empty-project")
install("old-project", "numpy", "1.21.0")
install("new-project", "numpy", "1.26.4")
install("new-project", "pandas", "2.1.0")
for name in ["old-project", "new-project", "empty-project"]:
    print(show(name))
