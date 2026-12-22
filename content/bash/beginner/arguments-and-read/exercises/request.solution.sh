#!/bin/bash
# These two lines read a title and a member, and hand them to this script
# as its arguments, as if you had typed: bash request.sh "title" "member"
read -r title
read -r member
set -- "$title" "$member"

echo "Arguments: $#"
echo "Title: $1"
echo "Member: $2"
