#!/bin/bash
echo "this program:"
ps -o comm= -p "$$"
kill -0 "$$" && echo 'it exists, and I may signal it'
