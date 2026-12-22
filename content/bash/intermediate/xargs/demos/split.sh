#!/bin/bash
printf 'annual report.txt\n' | xargs printf '[%s]\n'
echo '--- with NUL between the names:'
printf 'annual report.txt\0' | xargs -0 printf '[%s]\n'
