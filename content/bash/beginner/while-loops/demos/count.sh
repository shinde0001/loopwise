n=1
while [[ $n -le 3 ]]; do
    echo "Ticket $n"
    n=$((n + 1))
done
echo "After the loop, n is $n"
