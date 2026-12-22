read -r waiting
read -r each
week=0
while [[ $waiting -gt 0 ]]; do
    waiting=$((waiting - each))
    week=$((week + 1))
    if [[ $waiting -lt 0 ]]; then
        waiting=0
    fi
    echo "Week $week: $waiting waiting"
done
echo "Done after $week weeks"
