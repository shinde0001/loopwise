#!/bin/bash
seq 7 | xargs -n 3 sh -c 'echo "run with $# arguments: $*"' _
