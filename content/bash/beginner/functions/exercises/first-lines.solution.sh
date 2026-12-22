peek() {
  local file="$1"
  echo "== $file =="
  head -n 1 "$file"
}
peek members.txt
peek todo.txt
peek books/novels.txt
