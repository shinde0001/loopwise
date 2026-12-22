while IFS=';' read -r door time state; do
    echo "$door"
done < logs/door.log
echo "---"
while read -r door time state; do
    echo "$door was $state at $time"
done < logs/door.log
