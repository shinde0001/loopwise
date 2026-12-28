#!/bin/bash
# The same line, cut in different ways.
line="105;2026-03-06;hill;Emil;The Long River;novel;17"
echo "one field:    $(echo "$line" | cut -d';' -f5)"
echo "two fields:   $(echo "$line" | cut -d';' -f5,6)"
echo "a range:      $(echo "$line" | cut -d';' -f2-4)"
echo "from field 5: $(echo "$line" | cut -d';' -f5-)"
echo "all but 1, 4: $(echo "$line" | cut -d';' --complement -f1,4)"
echo "characters:   $(echo "$line" | cut -c5-14)"
echo "new delimiter: $(echo "$line" | cut -d';' -f5,6 --output-delimiter=' | ')"
