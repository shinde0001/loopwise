#!/bin/bash
sort > new.txt
sort members.txt > old.txt
diff old.txt new.txt > changes.txt
echo "added: $(grep -c '^>' changes.txt)"
echo "removed: $(grep -c '^<' changes.txt)"
