#!/bin/bash
printf '%s\n' 'keep_days=14' > hill.conf
cat > night.sh <<'END'
#!/bin/bash
keep=7
while IFS='=' read -r key value; do
  [[ $key == keep_days ]] && keep=$value
done < hill.conf
keep=${KEEP_DAYS:-$keep}
echo "keep $keep days"
END

bash night.sh
KEEP_DAYS=3 bash night.sh
bash night.sh
