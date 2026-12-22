#!/bin/bash
set -- "Mary Ann" "Chen"
echo "First: $1"
echo "Second: $2"
echo "How many: $#"
printf '<%s>\n' "$@"
