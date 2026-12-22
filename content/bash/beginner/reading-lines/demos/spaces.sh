printf '   Bread and Salt\n' > one.txt
while read -r line; do
    echo "[$line]"
done < one.txt
while IFS= read -r line; do
    echo "[$line]"
done < one.txt
