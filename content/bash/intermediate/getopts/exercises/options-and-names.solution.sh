# The words of one command line arrive on standard input
read -r -a words
set -- "${words[@]}"

loud=no
days=14
while getopts 'ld:' opt; do
  case $opt in
    l) loud=yes ;;
    d) days=$OPTARG ;;
    *) exit 2 ;;
  esac
done
shift $((OPTIND - 1))
echo "days=$days loud=$loud"
for name in "$@"; do
  echo "name: $name"
done
