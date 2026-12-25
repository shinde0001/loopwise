#!/bin/bash
mkdir -p backup
printf '%s\n' Amara Luis Chen > members.txt
# Friday night: the one backup, always under the same name.
cp members.txt backup/members.txt
# Saturday: somebody removes Luis by mistake.
sed -i '/Luis/d' members.txt
# Saturday night: the same name again.
cp members.txt backup/members.txt
echo "Luis in the backup: $(grep -c Luis backup/members.txt)"
