#!/bin/bash
pattern='old/my*'
as_text=$pattern
files=($pattern)
name=${files[0]}
echo "$as_text"
echo "$name"
