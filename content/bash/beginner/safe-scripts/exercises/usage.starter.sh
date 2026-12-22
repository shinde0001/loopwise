greet() {
  # Without exactly one argument: print "usage: greet NAME" to the error stream and return 2.
  echo "Hello, $1"
}
greet
echo "status $?"
greet Bo
echo "status $?"
