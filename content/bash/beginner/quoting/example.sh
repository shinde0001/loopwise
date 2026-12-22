#!/bin/bash
# Quotes decide what Bash may change in a line.
note="old/my notes.tmp"
title="Blue   Hour"
ls "$note"
echo "Title: $title"
echo 'Title: $title'
echo Title: $title
echo "The file costs \$5 to print"
