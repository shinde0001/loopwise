#!/bin/bash
umask 022
touch shared.txt
mkdir shared
umask 077
touch private.txt
mkdir private
stat -c '%a %A %n' shared.txt shared private.txt private
