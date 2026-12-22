cat > count.sh <<'END'
echo "lines: $(wc -l < "$1")"
END
bash count.sh gone.csv
echo "status: $?"
