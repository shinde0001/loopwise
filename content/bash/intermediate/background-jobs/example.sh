#!/bin/bash
ask() { sleep 0.2; echo "$1 answered" > "$1.txt"; }
ask Main &
ask Harbour &
ask Hill &
wait
cat Main.txt Harbour.txt Hill.txt
