#!/bin/bash
read -r member
echo "$member has $(grep -c "$member;" loans.csv) loans."
