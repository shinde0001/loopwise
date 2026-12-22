#!/bin/bash
night() { echo 'copied 12 files'; echo 'cannot copy lock' >&2; }
night > night.log 2>&1
echo "lines in the log: $(wc -l < night.log)"
night 2> errors.log | tee report.txt
echo "errors: $(cat errors.log)"
