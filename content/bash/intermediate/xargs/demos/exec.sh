#!/bin/bash
find books -name '*.txt' -exec wc -l {} + | sort
echo '--- one command per file:'
find books -name '*.txt' -exec echo checking {} \; | sort
