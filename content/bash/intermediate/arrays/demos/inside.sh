#!/bin/bash
shelf=(Water Sand)
shelf+=(Stone)
unset 'shelf[0]'
shelf=("${shelf[@]}")
echo "${shelf[0]}"
