# The words of one command line arrive on standard input
read -r -a words

cat > find-member.sh <<'END'
grep -x "$1" members.txt
END

# Do not change these two lines: they show what your script gives back
bash find-member.sh "${words[@]}" 2> errors.txt
echo "status $?, lines of errors: $(wc -l < errors.txt)"
