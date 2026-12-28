#!/bin/bash
# fakeai WORD: a pretend AI tool. Leave it as it is.
fakeai() {
  case $1 in
    sky) echo "science" ;;
    walls) echo "history" ;;
    cloud) echo "novel"; echo "fakeai: low confidence" >&2 ;;
    *) echo "fakeai: cannot read the model for '$1'" >&2; return 2 ;;
  esac
}

# For each word on standard input, run fakeai and print one line:
#   WORD -> answer: A | message: M | status: S
# A is what fakeai printed, M is what it said on the error channel. Print - for an empty A or M.
while read -r word; do
  answer=$(fakeai "$word" 2> message.txt)
  status=$?
  message=$(cat message.txt)
  echo "$word -> answer: ${answer:--} | message: ${message:--} | status: $status"
done
