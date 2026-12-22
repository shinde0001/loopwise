set -- -u -n 3 members.txt
upper=no
number=2
while getopts ':un:' opt; do
  case $opt in
    u) upper=yes ;;
    n) number=$OPTARG ;;
    *) echo "problem with -$OPTARG" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
if [[ $upper == yes ]]; then
  head -n "$number" "$1" | tr 'a-z' 'A-Z'
else
  head -n "$number" "$1"
fi
