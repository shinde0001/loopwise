backup() {
  if [[ $# -ne 1 ]]; then
    echo "usage: backup FILE" >&2
    return 2
  fi
  cp "$1" "$1.bak"
  echo "Saved $1.bak"
}
backup
echo "Status: $?"
backup members.txt
echo "Status: $?"
