#!/bin/bash
# Read the night password from a private file, refuse an open file, and pass it on standard input.
umask 077
mkdir -p secret
echo 'Lib-2026-night' > secret/db.pass
cat > upload.sh <<'END'
IFS= read -r password
[[ $password == Lib-2026-night ]] && echo "upload accepted" || echo "upload refused"
END

file=secret/db.pass
mode=$(stat -c '%a' "$file")
if [[ $mode != 600 && $mode != 400 ]]; then
  echo "refusing: $file has mode $mode" >&2
  exit 1
fi
IFS= read -r password < "$file"
printf '%s\n' "$password" | bash upload.sh
unset password
