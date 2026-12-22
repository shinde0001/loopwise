#!/bin/bash
echo "Without line 1:"
sed '1d' books/history.txt
echo "Without the last line:"
sed '$d' books/history.txt
