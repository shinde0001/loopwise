#!/bin/bash
read -r name
grep -q "$name" members.txt && echo "member" || echo "unknown"
