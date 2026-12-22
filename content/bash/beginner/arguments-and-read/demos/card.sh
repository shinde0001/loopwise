#!/bin/bash
printf '%s\n' 'echo "Hello, $1. You gave $# words."' > card.sh
bash card.sh Amara
bash card.sh Luis Chen
