#!/bin/bash
shelf() {
  case $1 in
    novel)   echo N ;;
    history) echo H ;;
    *)       echo X ;;
  esac
}
failed=0
check() {
  local name=$1 expected=$2 actual=$3
  if [[ $actual == "$expected" ]]; then echo "ok   $name"
  else echo "FAIL $name: expected '$expected', got '$actual'"; failed=$((failed + 1)); fi
}
check 'a novel'        N "$(shelf novel)"
check 'a science book' S "$(shelf science)"
echo "failed: $failed"
