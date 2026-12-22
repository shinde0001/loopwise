#!/bin/bash
grep ';science;' > science.txt
cut -d ';' -f 1,4 science.txt
