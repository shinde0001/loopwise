set -u
read -r file
if [[ ! -f "$file" ]]; then
  echo "no such file: $file" >&2
  exit 1
fi
cp "$file" "$file.bak"
echo "Saved $file.bak"
