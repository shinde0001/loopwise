#!/bin/bash
# Count the lines of the file whose name arrives
read -r file
wc -l < "$file"
