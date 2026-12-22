#!/bin/bash
for_shelf="room-2.jpg"
case "$for_shelf" in
  *.png) echo "a png picture" ;;
  room-?.jpg) echo "a picture of a room" ;;
  *.jpg) echo "another jpg picture" ;;
  *) echo "something else" ;;
esac
