#!/bin/bash
cat > clean.sh <<'END'
#!/bin/bash
dry=no
[[ ${1:-} == -n ]] && dry=yes
run() {
  if [[ $dry == yes ]]; then printf 'would run:'; printf ' %q' "$@"; echo; else "$@"; fi
}
for file in old/*.tmp; do
  run rm -- "$file"
done
END

echo "--- bash clean.sh -n"
bash clean.sh -n
echo "files in old: $(ls old | wc -l)"
echo "--- bash clean.sh"
bash clean.sh
echo "files in old: $(ls old | wc -l)"
