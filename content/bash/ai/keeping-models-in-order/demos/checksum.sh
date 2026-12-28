#!/bin/bash
echo "light 2" > model.txt
sha256sum model.txt > model.sha256
echo "right after keeping: $(sha256sum -c model.sha256)"
echo "light 3" > model.txt
if sha256sum -c --quiet model.sha256 > /dev/null 2>&1; then
  echo "the model is unchanged"
else
  echo "the model changed after it was kept"
fi
echo "the first 12 signs of the checksum, as written in the file: $(cut -c1-12 model.sha256)"
