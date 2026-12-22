# The words of one command line arrive on standard input
read -r -a words
set -- "${words[@]}"

# -h prints the two help lines. Otherwise print: ready
