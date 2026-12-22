#!/bin/bash
echo hello > page.txt
chmod 644 page.txt
new=$(mktemp page.txt.XXXXXX)
echo "hello again" > "$new"
mv "$new" page.txt
stat -c 'after mv:    %A' page.txt
chmod 644 page.txt
stat -c 'after chmod: %A' page.txt
