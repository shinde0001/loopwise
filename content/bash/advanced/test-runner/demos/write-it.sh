#!/bin/bash
shelf() {
  case ${1:0:1} in
    [A-Ma-m]) echo left ;;
    [N-Zn-z]) echo right ;;
    *) echo unknown ;;
  esac
}
assert_eq() { [[ $1 == "$2" ]] || { echo "  expected [$2], got [$1]"; exit 1; }; }

test_amara() { assert_eq "$(shelf Amara)" left; }
test_zola() { assert_eq "$(shelf Zola)" right; }

for t in $(compgen -A function test_); do
  if out=$("$t" 2>&1); then echo "ok   $t"; else echo "FAIL $t"; echo "$out"; fi
done
