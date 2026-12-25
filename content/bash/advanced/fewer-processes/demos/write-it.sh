#!/bin/bash
cat > files.sh <<'END'
for path in photos/*.jpg; do
  name=$(basename "$path" .jpg)
  echo "$name" | tr '[:lower:]' '[:upper:]'
done
END

strace -f -qq -e trace=execve -o p.txt bash files.sh
echo "programs: $(grep -c 'execve(' p.txt)"
