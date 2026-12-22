#!/bin/bash
pictures=(old/*.jpg)
echo "Without nullglob: ${#pictures[@]}"
echo "[${pictures[0]}]"
shopt -s nullglob
pictures=(old/*.jpg)
echo "With nullglob: ${#pictures[@]}"
