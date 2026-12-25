#!/bin/bash
# A pretend ssh: it runs the text in the folder machines/hill.
ssh() { (cd "machines/$1" && bash -c "${*:2}"); }
mkdir -p machines/hill
name='Ana; echo HACKED'
echo "plain:"
ssh hill "echo Looking up $name"
echo "with %q:"
printf -v safe '%q' "$name"
ssh hill "echo Looking up $safe"
