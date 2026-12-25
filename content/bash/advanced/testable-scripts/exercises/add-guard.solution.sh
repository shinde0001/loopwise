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
if [[ ${BASH_SOURCE[0]} == "$0" ]]; then
  main
fi
END

# The test: load fees.sh and check late_fee. Leave these lines as they are.
source fees.sh
for days in 3 15 30; do
  echo "$days days: $(late_fee "$days") cents"
done
