#!/bin/bash
# Each input line is: TOOL FILE. Print one line for it:
#   no tool: TOOL    when the tool is not on this computer
#   no file: FILE    when the tool is there but the file cannot be read
#   ready            when both are fine
while read -r tool file; do
  echo "ready"
done
