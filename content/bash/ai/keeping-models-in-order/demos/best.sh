#!/bin/bash
printf 'run;min;right\nrun-01;2;3\nrun-02;1;5\nrun-03;3;1\nrun-04;1;5\n' > registry.csv
echo "most right answers first, the older run first when they are equal:"
tail -n +2 registry.csv | sort -t';' -k3,3nr -k1,1
echo "best: $(tail -n +2 registry.csv | sort -t';' -k3,3nr -k1,1 | head -n 1 | cut -d';' -f1)"
