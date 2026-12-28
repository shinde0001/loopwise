#!/bin/bash
# Two runs are kept already.
mkdir -p models/run-01 models/run-02
echo "min=1" > models/run-01/settings.txt
# The name of a new run arrives on standard input.
read -r name
# Keep the new run: make its folder and write its settings.
mkdir -p "models/$name"
echo "min=5" > "models/$name/settings.txt"
echo "created models/$name"
cat models/run-01/settings.txt
