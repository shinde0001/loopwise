#!/bin/bash
# Log lines: time state what name
awk '$2 == "ERROR" && $3 == "login" { print $4 " at " $1 }'
