#!/bin/bash
false &
true &
wait
echo "plain wait says: $?"
