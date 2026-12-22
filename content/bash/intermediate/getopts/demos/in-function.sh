show() {
  while getopts 'u' _; do echo "found -u"; done
}
echo "first call:"
show -u
echo "second call:"
show -u

fixed() {
  local OPTIND=1
  while getopts 'u' _; do echo "found -u"; done
}
echo "with local OPTIND:"
fixed -u
fixed -u
