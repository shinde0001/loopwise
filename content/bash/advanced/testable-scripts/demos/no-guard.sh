#!/bin/bash
cat > clean.sh <<'END'
old_names() { ls old; }
main() { rm -f old/*.tmp; echo "removed the temporary files"; }
main
END

echo "Before the test: $(ls old | wc -l) files in old"
source clean.sh
echo "The test only wanted old_names, but now: $(ls old | wc -l) files in old"
