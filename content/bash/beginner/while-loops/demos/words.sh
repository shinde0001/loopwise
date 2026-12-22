read -r word
while [[ $word != open ]]; do
    echo "$word is wrong"
    read -r word
done
echo "The door is open"
