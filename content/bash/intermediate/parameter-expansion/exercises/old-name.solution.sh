#!/bin/bash
# Read a file name such as room-1.jpg and print room-1-old.jpg
read -r name

echo "${name%.jpg}-old.jpg"
