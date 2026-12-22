double() {
  echo $(( $1 * 2 ))
}
result=$(double 21)
echo "The result is $result."
