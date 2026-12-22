#!/bin/bash
talk() { echo 'normal line'; echo 'error line' >&2; }

talk > out.txt
echo '--- out.txt:'
cat out.txt
