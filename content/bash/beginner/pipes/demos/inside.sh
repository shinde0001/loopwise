#!/bin/bash
cut -d ' ' -f 3 logs/access.log | sort | uniq -c
