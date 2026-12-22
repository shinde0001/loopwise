#!/bin/bash
mkdir monday tuesday
ln -sfn monday latest
ln -sfn tuesday latest
readlink latest
ls monday
echo "monday is still empty"
