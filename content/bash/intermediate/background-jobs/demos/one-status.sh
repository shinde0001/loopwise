#!/bin/bash
(sleep 0.1; exit 3) &
first=$!
(sleep 0.2; exit 0) &
second=$!

wait "$first"
echo "first: $?"
wait "$second"
echo "second: $?"
