# The words of one command line arrive on standard input, for example: -b Hill
read -r -a words
set -- "${words[@]}"

branch=Harbour
# Read the option -b here, then print: branch: NAME
