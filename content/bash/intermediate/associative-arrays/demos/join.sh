#!/bin/bash
cat > phones.txt <<'END'
Amara;201
Luis;305
END
declare -A phone
while IFS=';' read -r who number; do
    phone[$who]=$number
done < phones.txt

grep ';science;' loans.csv > science.csv
while IFS=';' read -r who title _; do
    echo "$title: $who, ${phone[$who]:-no number}"
done < science.csv
