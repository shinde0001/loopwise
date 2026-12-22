#!/bin/bash
limit=0.3
{ timeout "$limit" sleep 0.1; status=$?; } 2>/dev/null
echo "status: $status"
