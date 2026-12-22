#!/bin/bash
loans=9
if [[ $loans > 10 ]]; then echo "text: 9 comes after 10"; fi
if [[ $loans -gt 10 ]]; then echo "number: 9 is over 10"; else echo "number: 9 is not over 10"; fi
