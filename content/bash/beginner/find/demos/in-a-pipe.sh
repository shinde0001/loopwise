#!/bin/bash
find . -name '*.txt' | sort | head -n 3
echo "how many:"
find . -name '*.txt' | wc -l
