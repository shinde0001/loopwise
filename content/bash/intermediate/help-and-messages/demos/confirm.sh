cat > clean.sh <<'END'
printf 'Remove 2 files? [y/N] ' >&2
read -r answer
echo >&2
[[ $answer == [yY] ]] || { echo "nothing removed"; exit 1; }
rm old/notes.tmp "old/my notes.tmp"
echo "removed"
END
echo "--- just Enter"
echo "" | bash clean.sh
ls old | wc -l
echo "--- y"
echo "y" | bash clean.sh
ls old | wc -l
