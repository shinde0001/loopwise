set -- loans.csv -c
count=no
while getopts 'c' _; do
  count=yes
done
shift $((OPTIND - 1))
echo "count=$count, words left: $*"
