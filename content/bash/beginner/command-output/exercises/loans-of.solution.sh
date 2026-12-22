#!/bin/bash
name="Amara"
count="$(grep -c "$name;" loans.csv)"
echo "$name has $count loans."
