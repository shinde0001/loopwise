#!/bin/bash
cat > names.sh <<'END'
while IFS= read -r path; do
  file=$(basename "$path")
  echo "${file%.*}"
done
END

# The check: names.sh reads the paths from standard input. Leave these lines as they are.
strace -f -qq -e trace=execve -o p.txt bash names.sh
echo "programs: $(grep -c 'execve(' p.txt)"
