for f in books/*.txt; do
    echo "$f: $(wc -l < "$f")"
done
