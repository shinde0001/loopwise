greet() {
  if [[ $# -ne 1 ]]; then
    echo "usage: greet NAME" >&2
    return 2
  fi
  echo "Hello, $1"
}
greet
echo "status $?"
greet Bo
echo "status $?"
