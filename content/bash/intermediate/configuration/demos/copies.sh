cat > report.sh <<'END'
days=14
echo "late after $days days"
END
sed 's/days=14/days=21/' report.sh > report-hill.sh
echo 'echo "(new: a heading)"' >> report.sh
bash report.sh
echo "--- the Hill copy"
bash report-hill.sh
