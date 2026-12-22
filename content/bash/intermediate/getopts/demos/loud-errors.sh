set -- -z -d
while getopts 'd:' opt; do
  echo "opt is $opt"
done
