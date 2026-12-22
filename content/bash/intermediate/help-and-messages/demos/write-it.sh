cat > hello.sh <<'END'
usage() { echo "usage: hello.sh [-h] NAME"; }
while getopts ':h' opt; do
  case $opt in
    h) usage; exit 0 ;;
    *) usage >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
[[ $# -eq 1 ]] || { usage >&2; exit 2; }
echo "Hello, $1"
END
bash hello.sh Bo;  echo "status $?"
bash hello.sh -h;  echo "status $?"
bash hello.sh;     echo "status $?"
