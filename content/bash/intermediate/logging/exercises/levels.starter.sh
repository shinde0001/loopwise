#!/bin/bash
log() {
  echo "$1: ${*:2}"
}

read -r level
log DEBUG "reading the list"
log INFO "start"
log WARN "list is old"
log ERROR "no disk space"
