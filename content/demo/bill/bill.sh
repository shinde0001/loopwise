prices=(120 45 80)
total=0

for price in "${prices[@]}"; do
    total=$((total + price))
done

if (( total > 200 )); then
    total=$((total - 20))
fi

echo "Please pay $total"
