#!/bin/bash
# A short report that counts for itself.
members="$(wc -l < members.txt)"
errors="$(grep -c ERROR logs/access.log)"
shelves="$(ls books)"
echo "Members: $members"
echo "Errors in the log: $errors"
echo "$shelves"
echo "First job: $(head -n 1 todo.txt)"
