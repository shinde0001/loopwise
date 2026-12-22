#!/bin/bash
card='H-1042'
re='^H-[0-9]+$'
if [[ $card =~ $re ]]; then echo 'without quotes: match'; fi
if [[ $card =~ "$re" ]]; then echo 'with quotes: match'; fi
