#!/bin/bash
declare -A rank=([DEBUG]=0 [INFO]=1 [WARN]=2 [ERROR]=3)

log() {
  (( ${rank[$1]} >= ${rank[$level]} )) || return 0
  echo "$1: ${*:2}"
}

read -r level
if [[ -z ${level:-} || -z ${rank[$level]:-} ]]; then level=INFO; fi
log DEBUG "reading the list"
log INFO "start"
log WARN "list is old"
log ERROR "no disk space"
