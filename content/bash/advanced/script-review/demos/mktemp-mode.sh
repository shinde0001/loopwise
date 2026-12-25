#!/bin/bash
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
echo "a new folder, made just now: $([[ -d $work ]] && echo yes)"
echo "its mode: $(stat -c '%a' "$work")"
echo 'hill: 2 loans' > "$work/report.txt"
echo "the report: $(< "$work/report.txt")"
