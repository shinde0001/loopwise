#!/bin/bash
grep -q "Chen" members.txt
echo "Chen: $?"
grep -q "Zoe" members.txt
echo "Zoe: $?"
grep -q "Zoe" guests.txt
echo "no such file: $?"
