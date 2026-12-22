for file in old/*; do
  cp "$file" "$file.bak"
done
ls old
