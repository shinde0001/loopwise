#!/bin/bash
cat > harbour.txt <<'END'
Nadia,harbour,14.03.2021
Owen,harbour,02.11.2022
Luis,harbour,30.06.2023
Amara,harbour,09.01.2024
END
# Give the list the form that the main library uses.
sed -E \
  -e 's/,/;/g' \
  -e 's/([0-9]{2})\.([0-9]{2})\.([0-9]{4})/\3-\2-\1/' \
  harbour.txt > harbour-new.txt
cat harbour-new.txt
