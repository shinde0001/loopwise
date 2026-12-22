#!/bin/bash
set -- -q members.txt
usage() {
  cat <<END
usage: count.sh [-h] [-q] FILE
Counts the lines of FILE.
  -h  show this help
  -q  print only the number
END
}
quiet=no
while getopts ':hq' opt; do
  case $opt in
    h) usage; exit 0 ;;
    q) quiet=yes ;;
    *) usage >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
if [[ $# -ne 1 ]]; then usage >&2; exit 2; fi
[[ -f $1 ]] || { echo "count.sh: no file $1" >&2; exit 1; }
if [[ $quiet == no ]]; then echo -n "lines in $1: "; fi
wc -l < "$1"
