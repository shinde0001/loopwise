#!/bin/bash
ssh() { (cd "machines/$1" && BRANCH=$1 bash -c "${*:2}"); }
mkdir -p machines/hill
BRANCH=central
echo "Here: $BRANCH"
ssh hill "echo double quotes: $BRANCH"
ssh hill 'echo single quotes: $BRANCH'
