set -u
read -r file
if [[ ! -f "$file" ]]; then
  echo "count: no file $file" >&2
  exit 1
fi
wc -l < "$file"
