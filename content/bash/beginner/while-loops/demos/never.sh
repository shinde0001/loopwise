n=5
while [[ $n -le 3 ]]; do
    echo "Ticket $n"
    n=$((n + 1))
done
echo "No tickets today"
