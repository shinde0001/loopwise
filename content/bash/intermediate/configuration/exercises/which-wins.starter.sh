# Line 1: the value for LIB_DAYS (may be empty). Line 2: the words of the command line.
read -r LIB_DAYS
read -r -a words
export LIB_DAYS
set -- "${words[@]}"

days=14
echo "$days"
