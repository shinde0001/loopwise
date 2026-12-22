set -- -d 30 loans.csv members.txt
while getopts 'd:' opt; do
  case $opt in
    d) days=$OPTARG ;;
    *) exit 2 ;;
  esac
done
echo "before: $# words, first is $1, OPTIND is $OPTIND"
shift $((OPTIND - 1))
echo "after:  $# words, first is $1"
echo "days: $days"
