#!/bin/bash
cat > clean.sh <<'END'
#!/bin/bash
dry=no
[[ ${1:-} == -n ]] && dry=yes
run() {
  if [[ $dry == yes ]]; then printf 'would run:'; printf ' %q' "$@"; echo; else "$@"; fi
}
n=0
for file in old/*.tmp; do
  run rm -- "$file"
  n=$((n + 1))
done
if [[ $dry == yes ]]; then
  echo "would write to night.log: cleaned $n files"
else
  echo "cleaned $n files" > night.log
fi
END

# First a dry run, then the real one. Leave these lines as they are.
bash clean.sh -n
[[ -f night.log ]] || echo "no night.log yet"
bash clean.sh
cat night.log
