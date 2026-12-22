n=1
while true; do
    echo "Ticket $n"
    if [[ $n -eq 3 ]]; then
        break
    fi
    n=$((n + 1))
done
echo "Stopped"
