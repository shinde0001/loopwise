#!/bin/bash
callers=('Mary Ann' 'Luis')
echo 'With @:'
printf '[%s]\n' "${callers[@]}"
echo 'With *:'
printf '[%s]\n' "${callers[*]}"
echo "All on one line: ${callers[*]}"
