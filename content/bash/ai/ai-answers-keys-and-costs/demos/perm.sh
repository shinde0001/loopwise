#!/bin/bash
# A file for the key: only the owner may read and write it.
touch ai-key.txt
echo "before: $(stat -c %a ai-key.txt)"
chmod 600 ai-key.txt
echo "after: $(stat -c %a ai-key.txt)"
