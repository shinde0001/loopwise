#!/bin/bash
files=(photos/room-*.jpg)
printf '%s\n' "${files[@]##*/}"
echo '---'
printf '%s\n' "${files[@]%.jpg}"
