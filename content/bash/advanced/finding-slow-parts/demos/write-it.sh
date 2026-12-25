#!/bin/bash
cat > report.sh <<'END'
for member in $(cut -d';' -f1 loans.csv | tail -n +2 | sort -u); do
  n=$(grep -c "^$member;" loans.csv)
  echo "$member: $n loans"
done
END

strace -f -qq -e trace=execve -o programs.txt bash report.sh > /dev/null
echo "Programs started: $(grep -c 'execve(' programs.txt)"
