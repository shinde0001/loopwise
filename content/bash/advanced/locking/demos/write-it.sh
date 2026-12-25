#!/bin/bash
backup() {
  (
    flock -n 9 || { echo "$1: busy, skipped"; exit 0; }
    echo "$1: backup done"
  ) 9> backup.lock
}
backup timer
exec 8> backup.lock
flock 8
backup tariq
