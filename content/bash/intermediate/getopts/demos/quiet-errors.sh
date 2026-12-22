set -- -z -d
while getopts ':d:' opt; do
  case $opt in
    d) echo "days: $OPTARG" ;;
    :) echo "-$OPTARG needs a value" >&2 ;;
    '?') echo "I do not know -$OPTARG" >&2 ;;
  esac
done
