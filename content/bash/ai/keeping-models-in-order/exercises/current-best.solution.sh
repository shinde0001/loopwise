#!/bin/bash
mkdir -p models
echo "run;min;right" > models/registry.csv
# Each input line: the name of a run, its setting min, and how many of 6 validation titles were right. Leave this loop as it is.
while read -r name min right; do
  mkdir "models/$name"
  echo "min=$min" > "models/$name/settings.txt"
  echo "$name;$min;$right" >> models/registry.csv
done
# Point models/current at the best run: the most right answers, and the older run when they are equal.
best=$(tail -n +2 models/registry.csv | sort -t';' -k3,3nr -k1,1 | head -n 1 | cut -d';' -f1)
ln -sfn "$best" models/current
echo "current -> $(readlink models/current)"
cat models/current/settings.txt
