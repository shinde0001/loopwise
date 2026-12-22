total=0
for f in books/*.txt; do
    lines=$(wc -l < "$f")
    total=$((total + lines))
done
echo "$total books"
