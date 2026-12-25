#!/bin/bash
fine='x[$(echo "this ran" >&2)0]'
total=0
(( total += fine ))
echo "total: $total"
