cat > copy.sh <<'END'
die() {
  echo "copy.sh: $1" >&2
  exit "${2:-1}"
}
[[ $# -eq 1 ]] || die "usage: copy.sh FILE" 2
[[ -f $1 ]] || die "no file $1"
cp "$1" "$1.bak"
echo "copied $1"
END
bash copy.sh; echo "status: $?"
bash copy.sh gone.txt; echo "status: $?"
bash copy.sh todo.txt; echo "status: $?"
