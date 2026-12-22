#!/bin/bash
path="/home/student/backup.tar.gz"
echo "${path#*/}"
echo "${path##*/}"
echo "${path%.*}"
echo "${path%%.*}"
