cat > lib.sh <<'END'
LIB_NAME="city library"
label() {
  echo "$LIB_NAME: $1"
}
END
source ./lib.sh
line=$(label open)
echo "$line"
