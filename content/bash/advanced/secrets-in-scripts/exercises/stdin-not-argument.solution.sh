#!/bin/bash
# The upload tool. It shows its own command line, as every user on the machine could see it.
# Leave these lines as they are.
cat > upload.sh <<'END'
line=$(tr '\0' ' ' < /proc/$$/cmdline)
echo "visible to all: ${line% }"
if [[ $1 == --password-stdin ]]; then
  IFS= read -r password
elif [[ $1 == --password ]]; then
  password=$2
fi
[[ $password == Lib-2026-night ]] && echo "upload accepted" || echo "upload refused"
END
mkdir -p secret
echo 'Lib-2026-night' > secret/db.pass
chmod 600 secret/db.pass

IFS= read -r password < secret/db.pass
printf '%s\n' "$password" | bash upload.sh --password-stdin
