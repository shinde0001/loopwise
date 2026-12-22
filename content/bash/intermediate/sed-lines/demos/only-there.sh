#!/bin/bash
cat > hill.txt <<'END'
# Hill branch, list of members
name;branch;joined

Rosa;hill;2020-05-02
Chen;hill;2022-08-19
# Ilse has moved to Harbour
Samir;hill;2023-02-11

total;3
END
sed -n '/^Rosa;/s/hill/Hill/p' hill.txt
