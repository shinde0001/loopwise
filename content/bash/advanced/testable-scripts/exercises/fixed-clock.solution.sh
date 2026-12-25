#!/bin/bash
cat > loans.sh <<'END'
#!/bin/bash
# overdue DAY TODAY: prints overdue when a book lent on DAY is more than 14 days out on TODAY.
overdue() {
  local from to
  from=$(date -u -d "$1" +%s)
  to=$(date -u -d "$2" +%s)
  if (( (to - from) / 86400 > 14 )); then echo overdue; else echo "on time"; fi
}
main() {
  overdue "$1" "${TODAY:-$(date -u +%F)}"
}
if [[ ${BASH_SOURCE[0]} == "$0" ]]; then
  main "$@"
fi
END

# The test: each input line holds a loan day and the day to check. Leave these lines as they are.
source loans.sh
while read -r day today; do
  echo "$day on $today: $(overdue "$day" "$today")"
done
