#!/bin/bash
# The job dies in the middle of writing.
{
  echo "Amara"
  false && echo "Chen"
} > list.txt
echo "list.txt holds $(wc -l < list.txt) of 2 lines"
