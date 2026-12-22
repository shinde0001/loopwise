# The words of one command line arrive on standard input
read -r -a words
set -- "${words[@]}"

copies=1
while getopts 'c:' opt; do
  copies=$OPTARG
done
echo "copies: $copies"
