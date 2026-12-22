# Make sure that work.tmp is removed however the script ends.
grep "novel" loans.csv > work.tmp
read -r name
if ! grep "$name" work.tmp; then
  echo "no novels for $name" >&2
  exit 1
fi
