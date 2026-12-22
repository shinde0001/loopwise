#!/bin/bash
sha256sum books/*.txt > books.sha256
sha256sum -c books.sha256
echo 'one more line' >> books/history.txt
sha256sum -c books.sha256
echo "status: $?"
