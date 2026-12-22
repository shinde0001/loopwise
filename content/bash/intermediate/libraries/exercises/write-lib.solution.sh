cat > lib.sh <<'END'
is_member() {
  local file=members.txt
  grep -qx -- "$1" "$file"
}
END

source ./lib.sh
read -r name
file=members.txt
if is_member "$name"; then
  echo "$name is a member"
else
  echo "$name is not a member"
fi
echo "file is still $file"
