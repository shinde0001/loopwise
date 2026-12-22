#!/bin/bash
# warns
file="first.tmp"
trap "echo double quotes: $file" EXIT
trap -p EXIT
file="second.tmp"
