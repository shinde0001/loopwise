# The words of one command line arrive on standard input
read -r -a words
set -- "${words[@]}"

while getopts 'h' opt; do
  case $opt in
    h)
      cat <<END
usage: sync.sh [-h]
Copies the loan list to the branches.
END
      exit 0 ;;
    *) exit 2 ;;
  esac
done
echo "ready"
