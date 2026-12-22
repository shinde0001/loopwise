#!/bin/bash
mkdir -p desk/inbox
touch desk/a.tmp desk/inbox/b.tmp desk/inbox/keep.txt
mkdir desk/old.tmp
find desk -type f -name '*.tmp' | sort
