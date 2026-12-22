report() {
  echo "working on it" >&2
  echo "42"
}
number=$(report)
echo "Caught: $number"
