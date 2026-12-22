#!/bin/bash
echo "harbour-old" > list.txt
grep -q 'harbour' list.txt && echo "-q alone: harbour is there"
grep -qxF 'harbour' list.txt || echo "-qxF: harbour is not there"
