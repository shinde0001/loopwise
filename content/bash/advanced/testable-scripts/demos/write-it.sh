#!/bin/bash
cat > fees.sh <<'END'
#!/bin/bash
late_fee() {
  local days=$1
  if (( days > 14 )); then echo $(( (days - 14) * 5 )); else echo 0; fi
}
main() {
  echo "Sending the fee letters now..."
}
main
END

source fees.sh
for days in 3 14 15 30; do
  echo "$days days: $(late_fee "$days") cents"
done
