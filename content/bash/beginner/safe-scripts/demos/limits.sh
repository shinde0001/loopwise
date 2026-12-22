set -e
check() {
  false
  echo "still running inside check"
}
if check; then
  echo "check says yes"
fi
false || echo "handled"
echo "end"
