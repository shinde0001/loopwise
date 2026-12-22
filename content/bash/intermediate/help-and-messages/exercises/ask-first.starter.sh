# The words of one command line are the first line of input.
# The answer to the question is the second line.
read -r -a words
set -- "${words[@]}"

echo "cleared"
