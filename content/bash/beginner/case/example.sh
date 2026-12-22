#!/bin/bash
# The desk menu: one word, one job
read -r choice
case "$choice" in
  members)
    wc -l < members.txt
    ;;
  todo|tasks)
    cat todo.txt
    ;;
  *.log)
    cat "logs/$choice"
    ;;
  *)
    echo "I do not know: $choice"
    ;;
esac
