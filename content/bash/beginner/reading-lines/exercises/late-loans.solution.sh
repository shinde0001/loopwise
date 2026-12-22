late=0
while IFS=';' read -r member title days; do
    if [[ $days -gt 28 ]]; then
        echo "$member: $title"
        late=$((late + 1))
    fi
done
echo "Late: $late"
