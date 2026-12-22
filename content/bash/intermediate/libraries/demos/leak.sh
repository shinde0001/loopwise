cat > lib.sh <<'END'
longest() {
  file=$1
  wc -L < "$file"
}
END
source ./lib.sh
file=members.txt
longest books/history.txt > /dev/null
echo "my file is now: $file"
