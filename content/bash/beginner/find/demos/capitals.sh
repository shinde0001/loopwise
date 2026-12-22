#!/bin/bash
find . -name '*.TXT'
echo "with -iname:"
find . -iname '*.TXT' | sort
