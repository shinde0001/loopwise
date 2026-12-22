#!/bin/bash
grep -q "offline" logs/access.log && echo "Something was offline today"
echo "status: $?"
