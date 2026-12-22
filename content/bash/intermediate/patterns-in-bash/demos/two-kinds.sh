#!/bin/bash
card='H-12'
if [[ $card == H-* ]]; then
  echo 'The wildcard fits'
fi
re='^H-[0-9]{4}$'
if [[ ! $card =~ $re ]]; then
  echo 'The regular expression does not fit'
fi
