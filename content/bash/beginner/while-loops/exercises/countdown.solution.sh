read -r n
while [[ $n -gt 0 ]]; do
    echo "$n"
    n=$((n - 1))
done
echo "Doors open"
