#!/bin/bash
cat > notes.txt <<'END'
Amara: renew card H-1042
Luis: call back before 17:30
Chen: lost card H-2210, new card H-2318
Dana: ask for the H-shaped shelf
Emil: old card H-77, please replace
Farah: opened 2024-10-07, all fine
END
echo 'Without -E:'
grep 'H-[0-9]+' notes.txt
echo 'With -E:'
grep -E 'H-[0-9]+' notes.txt
