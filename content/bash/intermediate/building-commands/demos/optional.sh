#!/bin/bash
search() {
    local opts=()
    if [[ $2 == loud ]]; then
        opts+=(-n)
    fi
    echo "Search for $1:"
    grep "${opts[@]}" -- "$1" loans.csv
}
search 'Ten Bridges' quiet
search 'Ten Bridges' loud
