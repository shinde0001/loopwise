#!/bin/bash
# fails: unset-variable
set -u
files=()
echo "An empty array: ${#files[@]} items"
declare -a branches
echo "Never given a value:"
echo "${#branches[@]}"
