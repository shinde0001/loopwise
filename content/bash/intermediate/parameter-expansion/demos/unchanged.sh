#!/bin/bash
name="notes.txt"
echo "${name%.txt}"
echo "$name"
name="${name%.txt}"
echo "$name"
