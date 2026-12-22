set -- -vd30
while getopts 'vd:' opt; do
  echo "option $opt, value ${OPTARG-none}"
done
