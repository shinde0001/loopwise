#!/bin/bash
if [[ -f members.txt ]]; then echo "members.txt is a file"; fi
if [[ -d books ]]; then echo "books is a folder"; fi
if [[ -e books ]]; then echo "books exists"; fi
if [[ ! -f books ]]; then echo "books is not a file"; fi
