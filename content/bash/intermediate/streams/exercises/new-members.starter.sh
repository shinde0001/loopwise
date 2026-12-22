#!/bin/bash
# Line 1: the old members. Line 2: the members now.
read -r old
read -r new
tr ' ' '\n' <<< "$old" > old.txt
tr ' ' '\n' <<< "$new" > new.txt
comm -13 old.txt new.txt
