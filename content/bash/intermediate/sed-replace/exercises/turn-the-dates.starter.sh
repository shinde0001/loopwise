#!/bin/bash
# Lines arrive on standard input: name,branch,DD.MM.YYYY
# Print them as: name;branch;YYYY-MM-DD

sed 's/,/;/g'
