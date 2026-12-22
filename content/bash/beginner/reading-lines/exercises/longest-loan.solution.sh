most=0
who=nobody
what=nothing
while IFS=';' read -r member title days; do
    if [[ $days -gt $most ]]; then
        most=$days
        who=$member
        what=$title
    fi
done
echo "$who has had $what for $most days"
