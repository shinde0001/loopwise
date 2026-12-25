#!/bin/bash
# Last night's archive. Leave these lines as they are.
mkdir -p archive
cp loans.csv members.txt archive/

# Owner: read and write. Group: read. Others: nothing. The folder: owner all, group enter and list.
chmod 640 archive/*
chmod 750 archive
stat -c '%a %n' archive archive/* | sort -k2
