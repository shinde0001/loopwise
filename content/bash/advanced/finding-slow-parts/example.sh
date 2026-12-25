#!/bin/bash
# Which line of the late report runs most often, and how many programs does it start?
cat > report.sh <<'END'
#!/bin/bash
while IFS=';' read -r member title kind days; do
  name=$(echo "$member" | tr '[:lower:]' '[:upper:]')
  if (( days > 14 )); then
    echo "$name: $title is late"
  fi
done < <(tail -n +2 loans.csv)
END

PS4='+ line ${LINENO}: ' bash -x report.sh 2> trace.txt > /dev/null
echo "The busiest lines of report.sh:"
grep -o '^+* line [0-9]*' trace.txt | sed 's/^+* //' | sort | uniq -c |
  sort -k1,1nr -k3,3n | head -n 3 | awk '{ print "  line " $3 ": " $1 " steps" }'

strace -f -qq -e trace=execve -o programs.txt bash report.sh > /dev/null
echo "Programs started: $(grep -c 'execve(' programs.txt)"
