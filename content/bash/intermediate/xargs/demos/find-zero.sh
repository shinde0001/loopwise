#!/bin/bash
find old -name '*.tmp' -print0 | sort -z | xargs -0 -n 1 echo 'found:'
