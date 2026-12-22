cat > count.sh <<'END'
while getopts ':n' opt; do
  [[ $opt == '?' ]] && { echo "unknown option -$OPTARG" >&2; exit 2; }
done
shift $((OPTIND - 1))
wc -l -- "$@"
END
echo 'one line' > -draft.txt
bash count.sh -draft.txt
echo "--- with two dashes first"
bash count.sh -- -draft.txt
