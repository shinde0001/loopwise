#!/bin/bash
grep printer logs/access.log
echo "---"
grep -v OK logs/access.log
