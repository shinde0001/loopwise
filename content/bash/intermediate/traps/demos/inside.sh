#!/bin/bash
set -e
made=""
cleanup() {
  if [[ -n $made ]]; then
    rm -r "$made"
  fi
}
trap cleanup EXIT

mkdir work
made=work
cp members.txt work/
echo "copied"
