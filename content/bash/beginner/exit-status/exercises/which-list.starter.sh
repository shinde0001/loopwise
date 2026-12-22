#!/bin/bash
# Read a title. Print history, novels, science or "not in the library".
read -r title
grep -q "$title" books/history.txt
echo "history"
