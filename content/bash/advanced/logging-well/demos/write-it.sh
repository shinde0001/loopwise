#!/bin/bash
NOW='2026-06-04 03:00:00'
log() {
  printf '%s %s\n' "$NOW" "$*" >> report.log
}
log start
log error
cat report.log
