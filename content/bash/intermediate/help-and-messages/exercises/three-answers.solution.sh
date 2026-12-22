# The words of one command line arrive on standard input
read -r -a words

cat > find-member.sh <<'END'
if [[ $# -ne 1 ]]; then
  echo "usage: find-member.sh NAME" >&2
  exit 2
fi
if ! grep -x "$1" members.txt; then
  echo "find-member.sh: no member $1" >&2
  exit 1
fi
END

# Do not change these two lines: they show what your script gives back
bash find-member.sh "${words[@]}" 2> errors.txt
echo "status $?, lines of errors: $(wc -l < errors.txt)"
