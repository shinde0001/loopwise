#!/bin/bash
declare -A rank=([DEBUG]=0 [INFO]=1 [WARN]=2 [ERROR]=3)
level=${LOG_LEVEL:-INFO}

log() {
  (( ${rank[$1]} >= ${rank[$level]} )) || return 0
  echo "$1: ${*:2}" >&2
}

log DEBUG "members.txt has 6 lines"
log INFO "start"
log WARN "loans.csv is old"
log ERROR "cannot copy"
