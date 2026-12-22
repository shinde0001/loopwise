#!/bin/bash
tar -czf a.tar.gz todo.txt
echo 'new task from this morning' > todo.txt
tar -xzf a.tar.gz
cat todo.txt
