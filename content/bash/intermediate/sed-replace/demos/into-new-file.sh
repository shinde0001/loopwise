#!/bin/bash
cat > harbour.txt <<'END'
Nadia,harbour,14.03.2021
Owen,harbour,02.11.2022
Luis,harbour,30.06.2023
Amara,harbour,09.01.2024
END
sed 's/,/;/g' harbour.txt > harbour-new.txt
echo "The old file:"
head -n 1 harbour.txt
echo "The new file:"
head -n 1 harbour-new.txt
