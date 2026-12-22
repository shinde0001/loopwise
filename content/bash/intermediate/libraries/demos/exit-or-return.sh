cat > lib.sh <<'END'
need_file() {
  [[ -f $1 ]] && return 0
  echo "missing: $1" >&2
  return 1
}
END
source ./lib.sh
need_file gone.txt || echo "the script decides what to do"
need_file todo.txt && echo "todo.txt is there"
