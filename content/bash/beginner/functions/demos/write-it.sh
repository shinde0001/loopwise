box() {
  echo "== $1 =="
  head -n 2 "$2"
}
box Members members.txt
box Jobs todo.txt
