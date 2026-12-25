#!/bin/bash
# Write night.sh for this run, then test one of its functions without running the job.
cat > night.sh <<'END'
#!/bin/bash
# too_old DAY TODAY KEEP: prints yes when DAY is more than KEEP days before TODAY.
too_old() {
  local from to
  from=$(date -u -d "$1" +%s)
  to=$(date -u -d "$2" +%s)
  if (( (to - from) / 86400 > $3 )); then echo yes; else echo no; fi
}
main() {
  local today=${TODAY:-$(date -u +%F)}
  echo "The night job runs for $today."
}
if [[ ${BASH_SOURCE[0]} == "$0" ]]; then
  main "$@"
fi
END

source night.sh
echo "8 days, keep 7: $(too_old 2026-06-01 2026-06-09 7)"
echo "7 days, keep 7: $(too_old 2026-06-02 2026-06-09 7)"
TODAY=2026-06-09 bash night.sh
