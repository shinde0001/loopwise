# The words of one command line arrive on standard input
read -r -a words
set -- "${words[@]}"

loud=no
# Read -l (no value) and -d DAYS, then print the settings and each name
