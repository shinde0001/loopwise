# The words of one command line arrive on standard input, for example: -b Hill
read -r -a words
set -- "${words[@]}"

branch=Harbour
while getopts 'b:' opt; do
  case $opt in
    b) branch=$OPTARG ;;
    *) exit 2 ;;
  esac
done
echo "branch: $branch"
