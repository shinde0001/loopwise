cat > lib.sh <<'END'
# Write the function is_member here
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
