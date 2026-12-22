# The words of one command line arrive on standard input
read -r -a words
set -- "${words[@]}"

copies=1
while getopts ':c:' opt; do
  case $opt in
    c) copies=$OPTARG ;;
    :) echo "-$OPTARG needs a value"; exit 2 ;;
    *) echo "unknown option -$OPTARG"; exit 2 ;;
  esac
done
echo "copies: $copies"
