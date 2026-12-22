#!/bin/bash
# Line 1: the old members. Line 2: the members now.
read -r old
read -r new
comm -13 <(tr ' ' '\n' <<< "$old" | sort) <(tr ' ' '\n' <<< "$new" | sort)
