#!/bin/bash
cmd=(grep -c)
cmd+=(-i)
cmd+=('the' books/novels.txt)
"${cmd[@]}"
