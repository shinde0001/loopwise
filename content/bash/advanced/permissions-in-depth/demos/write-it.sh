#!/bin/bash
mkdir -p backup
cp loans.csv backup/
stat -c '%a %A %n' backup backup/loans.csv
chmod 750 backup
chmod u=rw,g=r,o= backup/loans.csv
stat -c '%a %A %n' backup backup/loans.csv
