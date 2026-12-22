#!/bin/bash
# Each line: room temperature
awk '$2 < min { min = $2; room = $1 } END { print room, min }'
