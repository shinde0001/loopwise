#!/bin/bash
path="todo.txt"
echo "dirname: $(dirname "$path")"
echo "expansion: ${path%/*}"
