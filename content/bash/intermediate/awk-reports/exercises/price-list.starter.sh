#!/bin/bash
# Each line of input: name;days
awk -F ';' '{ print $1, $2 }'
