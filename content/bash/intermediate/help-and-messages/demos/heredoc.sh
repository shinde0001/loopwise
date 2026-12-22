name=Bo
cat <<END
Hello $name,
   spaces and "quotes" stay as they are.
You have $((2 + 3)) books.
END
echo "--- with a quoted END"
cat <<'END'
Hello $name, you have $((2 + 3)) books.
END
