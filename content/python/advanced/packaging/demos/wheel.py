import sys
import zipfile

with zipfile.ZipFile("bikehire-1.4.2-py3-none-any.whl", "w") as wheel:
    wheel.writestr("bikehire/__init__.py", '__version__ = "1.4.2"\n')
    wheel.writestr("bikehire-1.4.2.dist-info/METADATA", "Name: bikehire\nVersion: 1.4.2\n")

with zipfile.ZipFile("bikehire-1.4.2-py3-none-any.whl") as wheel:
    for name in wheel.namelist():
        print(name)
    print(wheel.read("bikehire-1.4.2.dist-info/METADATA").decode().splitlines()[1])

sys.path.insert(0, "bikehire-1.4.2-py3-none-any.whl")
import bikehire

print("imported from the zip:", bikehire.__version__)
