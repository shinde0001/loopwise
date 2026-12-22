#!/bin/bash
set -eo pipefail
echo "Counting..."
found=$(grep -c 'FIRE' logs/door.log)
echo "Fire alarms: $found"
