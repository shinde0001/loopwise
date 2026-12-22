#!/bin/bash
cut -d ';' -f 2 | sort | uniq -c | sort -n -r | head -n 1
