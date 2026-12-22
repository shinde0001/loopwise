#!/bin/bash
echo 'A: > all.log 2>&1'
ls members.txt nothing.txt > all.log 2>&1
wc -l < all.log
echo 'B: 2>&1 > all.log'
# shellcheck disable=SC2069  # this order is the point
ls members.txt nothing.txt 2>&1 > all.log
wc -l < all.log
