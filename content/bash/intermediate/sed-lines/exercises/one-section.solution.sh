#!/bin/bash
sed -n '/^\[hill\]$/,/^$/p' | sed -e '1d' -e '/^$/d'
