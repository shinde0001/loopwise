#!/bin/bash
word="todo"
case "$word" in
  members) echo "count members" ;;
  todo)    echo "show the list" ;;
  door)    echo "show the door log" ;;
  books)   echo "show the books" ;;
  *)       echo "unknown" ;;
esac
