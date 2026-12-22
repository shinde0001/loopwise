#!/bin/bash
set -e
trap 'echo "bye, status $?"' EXIT

mkdir work
echo "working"
cp members.txt work/
echo "finished"
