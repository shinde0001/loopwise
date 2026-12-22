while IFS=';' read -r member title kind days; do
    echo "$member has $title ($kind, $days days)"
done < loans.csv
