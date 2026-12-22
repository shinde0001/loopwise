cat > report.sh <<'OUTER'
usage() {
  cat <<END
usage: report.sh [-d DAYS] FILE
  -d DAYS  oldest loan allowed (default 14)
  -h       show this help
END
}
while getopts ':hd:' opt; do
  case $opt in
    h) usage; exit 0 ;;
    d) ;;
    *) usage >&2; exit 2 ;;
  esac
done
OUTER
bash report.sh -h
echo "status: $?"
echo "--- a wrong call, and its help thrown into a file"
bash report.sh -z > help.txt
echo "status: $?"
wc -l < help.txt
