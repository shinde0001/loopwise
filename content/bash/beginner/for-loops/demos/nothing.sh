for f in photos/*.gif; do
    echo "Found $f"
done
echo "---"
for f in photos/*.gif; do
    if [[ -e $f ]]; then
        echo "Found $f"
    fi
done
echo "Checked"
