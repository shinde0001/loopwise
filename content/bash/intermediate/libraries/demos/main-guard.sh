cat > greet.sh <<'END'
greet() { echo "Hello, $1"; }

if [[ ${BASH_SOURCE[0]} == "$0" ]]; then
  greet "${1:-reader}"
fi
END
echo "--- run"
bash greet.sh Bo
echo "--- sourced"
source ./greet.sh
echo "nothing was printed yet"
greet Ines
