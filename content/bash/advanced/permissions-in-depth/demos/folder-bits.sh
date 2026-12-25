#!/bin/bash
mkdir -p room
echo "secret plan" > room/plan.txt
chmod u=rw room
echo "--- room: r but no x for its owner"
ls room
cat room/plan.txt
chmod u=wx room
echo "--- room: x but no r for its owner"
ls room
cat room/plan.txt
