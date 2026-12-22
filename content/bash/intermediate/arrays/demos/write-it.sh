#!/bin/bash
rooms=('Reading room' 'Archive')
for room in "${rooms[@]}"; do
    echo "Lock: $room"
done
