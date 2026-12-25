#!/bin/bash
sha256sum books/*.txt > MANIFEST.sha256
tar -czf backup.tar.gz books MANIFEST.sha256
# A week later the originals have changed. The backup must still be as it was.
echo 'Ocean Life' >> books/science.txt
dir=$(mktemp -d)
tar -xzf backup.tar.gz -C "$dir"
echo '--- against the originals:'
diff -rq books "$dir/books" | sed "s|$dir|RESTORED|"
echo '--- against the manifest:'
(cd "$dir" && sha256sum -c MANIFEST.sha256)
