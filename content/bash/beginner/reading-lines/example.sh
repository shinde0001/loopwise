# A reminder for every loan that is more than 28 days old
while IFS=';' read -r member title kind days; do
    if [[ $member != member ]]; then
        if [[ $days -gt 28 ]]; then
            echo "$member, please bring back $title ($kind, $days days)"
        fi
    fi
done < loans.csv
echo "End of the list"
