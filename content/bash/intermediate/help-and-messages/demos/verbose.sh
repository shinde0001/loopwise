cat > load.sh <<'END'
level=1
while getopts 'qv' opt; do
  case $opt in
    q) level=0 ;;
    v) level=2 ;;
    *) exit 2 ;;
  esac
done
debug() { if (( level >= 2 )); then echo "debug: $1" >&2; fi; }
info()  { if (( level >= 1 )); then echo "$1"; fi; }
debug "reading members.txt"
info "6 members loaded"
END
echo "--- normal"; bash load.sh
echo "--- quiet";  bash load.sh -q
echo "--- verbose"; bash load.sh -v
