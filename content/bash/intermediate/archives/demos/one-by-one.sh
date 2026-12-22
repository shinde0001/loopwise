#!/bin/bash
mkdir send
cp books/*.txt send/
ls send
echo "files to send: $(ls send | wc -l)"
