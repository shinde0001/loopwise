#!/bin/bash
# A new list of names arrives on standard input, in any order.
# Compare it with members.txt. Print two lines:
#   added: how many names are new
#   removed: how many names are gone

cat > new.txt
diff members.txt new.txt
