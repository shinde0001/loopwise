set -- -c -k novel loans.csv
while getopts 'ck:' opt; do
  seen="$opt ${OPTARG-}"
done
shift $((OPTIND - 1))
file=$1
echo "$file, last seen: $seen"
