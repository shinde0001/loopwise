#!/bin/bash
bash -c 'exit 3'
echo "ended by itself: $?"
{ bash -c 'kill -TERM $$'; status=$?; } 2>/dev/null
echo "ended by a signal: $status"
number=$((status - 128))
echo "signal number: $number"
echo "signal name: $(kill -l "$number")"
