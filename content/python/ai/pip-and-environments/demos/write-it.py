environments = {"project": {}}

def install(env, package, version):
    environments[env][package] = version

install("project", "numpy", "1.26.4")
install("project", "pandas", "2.1.0")
print(sorted(environments["project"]))
print(environments["project"]["numpy"])
