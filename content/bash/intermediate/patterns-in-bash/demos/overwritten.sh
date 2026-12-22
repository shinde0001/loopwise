#!/bin/bash
re='^([CHL])-([0-9]{4})$'
[[ 'H-1042' =~ $re ]]
echo "First: ${BASH_REMATCH[2]}"
[[ 'nonsense' =~ $re ]]
echo "Then: [${BASH_REMATCH[2]}]"
