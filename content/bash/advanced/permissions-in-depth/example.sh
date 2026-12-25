#!/bin/bash
# Make tonight's archive private, and check that nothing in it is open to others.
umask 077
mkdir -p archive
cp loans.csv members.txt archive/
echo "night of 2026-06-09" > archive/note.txt
chmod 644 archive/note.txt

stat -c '%a %A %n' archive archive/* | sort -k3
open=$(find archive -perm /o=rwx | sort)
if [[ -n $open ]]; then
  echo "Open to others:"
  echo "$open"
fi
