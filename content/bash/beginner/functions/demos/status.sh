is_member() {
  grep -q -x "$1" members.txt
}
if is_member Chen; then
  echo "Chen is a member."
fi
is_member Zoe
echo "Status for Zoe: $?"
