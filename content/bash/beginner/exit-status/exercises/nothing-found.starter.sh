#!/bin/bash
# Read a word. Stop with a message if the access log does not contain it.
read -r word
grep -c "$word" logs/access.log
