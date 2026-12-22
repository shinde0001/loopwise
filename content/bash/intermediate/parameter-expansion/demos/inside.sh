#!/bin/bash
path="photos/room-1.jpg"
name="${path##*/}"
folder="${path%/*}"
base="${name%.*}"
ending="${name##*.}"
echo "$folder | $base | $ending"
