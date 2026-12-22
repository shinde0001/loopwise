#!/bin/bash
# Two words arrive on two lines: what to do, and which list of books
read -r action
read -r list
cat "books/$list.txt"
