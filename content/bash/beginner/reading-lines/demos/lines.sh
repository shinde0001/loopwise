while IFS= read -r line; do
    echo "Book: $line"
done < books/science.txt
