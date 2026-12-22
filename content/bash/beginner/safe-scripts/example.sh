set -u
trap 'echo "The script has ended."' EXIT
file="${1:-members.txt}"
if [[ ! -f "$file" ]]; then
  echo "backup: there is no file $file" >&2
  exit 1
fi
cp "$file" "$file.bak"
echo "Copied $file to $file.bak"
