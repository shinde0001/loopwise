#!/bin/bash
printf 'Ten Bridges\nBlue Hour\nThe Night Sky\nThe "Last" Garden\nQuiet Mountains\nRoman Bridges\nWater Cycles\nStar Maps\n' > titles.txt
good_results() {
  printf 'Ten Bridges;history;0.9\nBlue Hour;novel;0.9\nThe Night Sky;science;0.9\nThe "Last" Garden;novel;0.9\nQuiet Mountains;unknown;0\nRoman Bridges;history;0.9\nWater Cycles;science;0.8\nStar Maps;science;0.9\n'
}
check_results() {
  local results=$1 titles=$2 fails=0 want got bad unknown distinct
  if [[ ! -s $results ]]; then
    echo "FAIL: $results is missing or empty"
    return 1
  fi
  want=$(wc -l < "$titles")
  got=$(wc -l < "$results")
  if (( want != got )); then
    echo "FAIL: $got results for $want titles"
    fails=$((fails + 1))
  fi
  bad=$(awk -F';' 'NF != 3 || $2 !~ /^(science|novel|history|unknown)$/ || $3 !~ /^[0-9.]+$/ || $3 > 1 { n++ } END { print n + 0 }' "$results")
  if (( bad > 0 )); then
    echo "FAIL: $bad lines with a wrong shape, subject or confidence"
    fails=$((fails + 1))
  fi
  unknown=$(grep -c ';unknown;' "$results")
  if (( unknown * 4 > got )); then
    echo "FAIL: more than a quarter of the answers are unknown ($unknown of $got)"
    fails=$((fails + 1))
  fi
  distinct=$(cut -d';' -f2 "$results" | sort -u | wc -l)
  if (( got >= 4 && distinct < 2 )); then
    echo "FAIL: every answer is the same subject"
    fails=$((fails + 1))
  fi
  echo "$fails checks failed"
  return $(( fails > 0 ))
}
mkdir -p published
echo "last accepted run" > published/results.csv
publish() {
  if check_results results.csv titles.txt > check.out; then
    cp results.csv published/results.csv
    echo "published: $(wc -l < published/results.csv) lines"
  else
    echo "NOT published. The reasons:"
    grep FAIL check.out
    echo "published still holds: $(head -n 1 published/results.csv)"
  fi
}
echo "--- a night with 3 results missing"
good_results | head -n 5 > results.csv
publish
echo "--- a good night"
good_results > results.csv
publish
