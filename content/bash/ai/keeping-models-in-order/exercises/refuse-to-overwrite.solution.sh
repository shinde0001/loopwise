#!/bin/bash
# Two runs are kept already.
mkdir -p models/run-01 models/run-02
echo "min=1" > models/run-01/settings.txt
# The name of a new run arrives on standard input.
read -r name
# Keep the new run: make its folder and write its settings. Refuse when the folder exists.
if [[ -e "models/$name" ]]; then
  echo "refused: models/$name exists"
else
  mkdir "models/$name"
  echo "min=5" > "models/$name/settings.txt"
  echo "created models/$name"
fi
cat models/run-01/settings.txt
