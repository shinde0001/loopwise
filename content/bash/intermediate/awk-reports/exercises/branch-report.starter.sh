#!/bin/bash
# Each line of input: branch;days
awk -F ';' '{ print $1, $2 }'
