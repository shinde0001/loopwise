cat > days.sh <<'END'
late_by() { echo $(( $1 - ${2:-14} )); }
late_by "$1"
END

read -r days
echo "--- run"
bash days.sh "$days"
echo "--- sourced"
source ./days.sh
echo "result: $(late_by "$days" 21)"
