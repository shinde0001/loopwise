cat > lib.sh <<'END'
die() { echo "$1" >&2; exit 1; }
need_file() { [[ -f $1 ]] || die "missing: $1"; }
END
source ./lib.sh || exit 1
need_file members.txt
echo "members.txt is there"
need_file gone.txt
echo "not reached"
