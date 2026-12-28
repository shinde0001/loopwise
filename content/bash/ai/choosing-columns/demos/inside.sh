#!/bin/bash
# What cut does to one line: split at the delimiter, pick the fields, join them.
line="105;2026-03-06;hill;Emil;The Long River;novel;17"
IFS=';' read -r id date branch member title subject days <<< "$line"
echo "the fields: $id | $date | $branch | $member | $title | $subject | $days"
echo "cut -f5,6:  $title;$subject"
echo "wanted:     $subject;$title"
