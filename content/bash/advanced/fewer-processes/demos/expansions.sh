#!/bin/bash
path="photos/room-1.jpg"
line="Amara;Water;science;12"
name="amara"

echo "basename:      $(basename "$path")"
echo '${path##*/}:   '"${path##*/}"
echo '${path%.*}:    '"${path%.*}"
echo '${line%%;*}:   '"${line%%;*}"
echo '${line##*;}:   '"${line##*;}"
echo '${name^^}:     '"${name^^}"
echo '$(( 12 * 5 )): '"$(( 12 * 5 ))"
