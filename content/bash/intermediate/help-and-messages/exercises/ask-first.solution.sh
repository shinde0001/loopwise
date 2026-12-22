# The words of one command line are the first line of input.
# The answer to the question is the second line.
read -r -a words
set -- "${words[@]}"

yes=no
while getopts 'y' opt; do
  case $opt in
    y) yes=yes ;;
    *) exit 2 ;;
  esac
done
if [[ $yes == no ]]; then
  printf 'Clear the list? [y/N] ' >&2
  read -r answer
  echo >&2
  if [[ $answer != [yY] ]]; then
    echo "kept"
    exit 1
  fi
fi
echo "cleared"
