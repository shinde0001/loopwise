#!/bin/bash
# Last night's backup, then the book lists are lost. Leave these lines as they are.
tar -czf backup.tar.gz books
rm books/*.txt
# The input is the name of the list to bring back, such as novels.txt.
read -r name
tar -xzf backup.tar.gz
ls books
