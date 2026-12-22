cd old || exit
for f in *; do
    cp "$f" "$f.bak"
done
ls
