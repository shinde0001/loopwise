#!/bin/bash
cat > night.conf <<'END'
keep_days=7
log_dir=logs; echo "I am a settings file, and I just ran a command."
END

echo "--- with source:"
# shellcheck source=/dev/null
source night.conf
echo "keep_days is $keep_days"
echo "--- read line by line:"
while IFS='=' read -r key value; do
  echo "key [$key], value [$value]"
done < night.conf
