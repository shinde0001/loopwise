cd old || exit
for f in *.tmp; do
    wc -l "$f"
done
