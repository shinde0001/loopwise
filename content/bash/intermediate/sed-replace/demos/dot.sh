#!/bin/bash
cat > harbour.txt <<'END'
Nadia,harbour,14.03.2021
Owen,harbour,02.11.2022
Luis,harbour,30.06.2023
Amara,harbour,09.01.2024
END
echo "The dot as a pattern:"
sed 's/./-/g' harbour.txt | head -n 1
echo "The dot as a dot:"
sed 's/\./-/g' harbour.txt | head -n 1
