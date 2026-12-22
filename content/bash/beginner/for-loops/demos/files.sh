for f in books/*.txt; do
    echo "== $f"
    head -n 1 "$f"
done
