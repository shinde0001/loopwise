#!/bin/bash
# Each input line is the name of one archive, in any order.
sort -t- -k2 > all.txt
newest_full=$(grep '^full-' all.txt | tail -n 1)
if [[ -z $newest_full ]]; then
  echo 'no full backup: cannot restore'
  exit 1
fi
echo "$newest_full"
while read -r archive; do
  if [[ $archive == incr-* && ${archive#incr-} > ${newest_full#full-} ]]; then
    echo "$archive"
  fi
done < all.txt
