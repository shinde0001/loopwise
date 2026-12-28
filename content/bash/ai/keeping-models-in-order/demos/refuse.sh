#!/bin/bash
mkdir -p models/run-01
echo "min=2" > models/run-01/settings.txt
if mkdir models/run-01 2>/dev/null; then
  echo "created"
else
  echo "refused: models/run-01 exists, nothing was changed"
fi
echo "settings now: $(cat models/run-01/settings.txt)"
echo "--- the same with mkdir -p and >, which never refuse"
mkdir -p models/run-01
echo "min=9" > models/run-01/settings.txt
echo "settings now: $(cat models/run-01/settings.txt)"
