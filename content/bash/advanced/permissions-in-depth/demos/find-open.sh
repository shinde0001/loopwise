#!/bin/bash
mkdir -p check
touch check/a.txt check/b.txt check/c.txt
chmod 600 check/a.txt
chmod 644 check/b.txt
chmod 666 check/c.txt
echo "readable by others:"
find check -type f -perm -o=r | sort
echo "writable by others:"
find check -type f -perm -o=w | sort
