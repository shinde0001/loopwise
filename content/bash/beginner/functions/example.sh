greet() {
  echo "Good morning, $1."
}
count() {
  local file="$1"
  echo "$file has $(wc -l < "$file") lines."
}
greet Bo
count members.txt
count todo.txt
