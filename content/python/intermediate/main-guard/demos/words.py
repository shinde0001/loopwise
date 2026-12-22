import sys
from pathlib import Path

print("Program:", Path(sys.argv[0]).name)
print("Words behind it:", sys.argv[1:])
