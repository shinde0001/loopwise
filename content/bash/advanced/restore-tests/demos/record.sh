#!/bin/bash
# The clock of this run, fixed so that the output is the same every time.
NOW='2026-06-10 06:00'
record() {
  printf '%s restore-test archive=%s files=%d result=%s\n' "$(date -u -d "$NOW" +%F)" "$1" "$2" "$3" >> restore.log
}
record full-2026-06-07.tar.gz 3 ok
record incr-2026-06-09.tar.gz 0 failed
cat restore.log
