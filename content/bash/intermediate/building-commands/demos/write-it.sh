#!/bin/bash
cmd=(find books -type f)
cmd+=(-name '*s.txt')
"${cmd[@]}" | sort
