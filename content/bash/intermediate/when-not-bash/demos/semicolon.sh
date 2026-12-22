#!/bin/bash
echo 'Amara;"Tea; a History";history;5' > one.csv
cut -d ';' -f 3 one.csv
