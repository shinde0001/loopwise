set -u
trap 'echo "cleaning up"; rm -f work.tmp' EXIT
echo "start" > work.tmp
if [[ ! -f nothing.txt ]]; then
  echo "nothing.txt is missing" >&2
  exit 3
fi
echo "not reached"
