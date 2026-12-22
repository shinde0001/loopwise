total=0
add() {
  local pages="$1"
  total=$(( total + pages ))
}
add 120
add 80
echo "Total: $total"
