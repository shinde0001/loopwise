books=10
trips=0
while [[ $books -gt 0 ]]; do
    books=$((books - 4))
    trips=$((trips + 1))
done
echo "$trips trips"
