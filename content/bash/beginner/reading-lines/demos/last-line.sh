printf 'Amara\nLuis\nChen' > names.txt
while IFS= read -r name; do
    echo "$name"
done < names.txt
echo "---"
while IFS= read -r name || [[ -n $name ]]; do
    echo "$name"
done < names.txt
