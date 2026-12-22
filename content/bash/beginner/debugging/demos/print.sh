file="members.txt "
echo "file is [$file]" >&2
if [[ -f "$file" ]]; then
  echo "found"
else
  echo "not found"
fi
