cat > late.sh <<'END'
file=$1
days=$2
echo "file: $file"
echo "older than: $days days"
END
bash late.sh loans.csv 30
echo "--- Tariq types them the other way round"
bash late.sh 30 loans.csv
