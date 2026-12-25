#!/bin/bash
cat > night.sh <<'END'
greet() { echo "hello from greet"; }
main() { echo "main ran: the night job starts"; }
if [[ ${BASH_SOURCE[0]} == "$0" ]]; then
  main
fi
END

echo "--- bash night.sh"
bash night.sh
echo "--- source night.sh"
source night.sh
greet
