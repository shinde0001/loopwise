#!/bin/bash
mkdir -p models
echo "run;min;right" > models/registry.csv
# Each input line: the name of a run, its setting min, and how many of 6 validation titles were right.
while read -r name min right; do
  mkdir "models/$name"
  echo "word novel $min" > "models/$name/model.txt"
  echo "min=$min" > "models/$name/settings.txt"
  echo "right $right of 6" > "models/$name/result.txt"
  (cd "models/$name" && sha256sum model.txt > model.sha256)
  echo "$name;$min;$right" >> models/registry.csv
done
cat models/registry.csv
# Check every model against its checksum. Leave this loop as it is.
for dir in models/run-*; do
  if (cd "$dir" && sha256sum -c --quiet model.sha256 > /dev/null 2>&1); then
    echo "${dir#models/}: ok"
  else
    echo "${dir#models/}: CHANGED"
  fi
done
