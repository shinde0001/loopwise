#!/bin/bash
# Make the practice folder for this job, then search it.
mkdir -p desk/inbox
touch desk/a.tmp desk/inbox/b.tmp desk/inbox/keep.txt
mkdir desk/old.tmp
# Print only the FILES that end in .tmp, sorted.
find desk -name '*.tmp' | sort
