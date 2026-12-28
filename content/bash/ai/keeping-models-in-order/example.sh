#!/bin/bash
# Keep every model in a folder of its own, with its settings, its log and its result.
# The data (title;subject) and two STAND-INS for real programs: smalllearn makes a model, smallai uses it.
echo "Sky and Stars;science|Water and Ice;science|Star Maps of the Sky;science|Deep Water Life;science|The Moon at Night;science|Rain and Water;science|The War Years;history|Kings and Empire;history|Empire of the Sea;history|Roman Bridges;history|Old War Maps;history|The Last King;history|Blue Evening;novel|A Love Letter;novel|The Garden Door;novel|Letters of Love;novel|Blue Garden;novel|A Quiet Night;novel" | tr '|' '\n' > train.csv
echo "Stars Over Water;science|A War of Kings;history|Love in the Garden;novel|Empire Maps;history|The Blue Sky;novel|Night Rain;science" | tr '|' '\n' > valid.csv
smalllearn() {
  awk -F';' -v min="$1" '{ line = tolower($1); gsub(/[^a-z ]/, " ", line); n = split(line, w, " ")
    for (i = 1; i <= n; i++) c[w[i] " " $2]++ }
  END { for (k in c) if (c[k] >= min) print k, c[k] }' | sort
}
smallai() {
  awk 'NR == FNR { w[$1 SUBSEP $2] += $3; kinds[$2] = 1; next }
  { delete s; line = tolower($0); gsub(/[^a-z ]/, " ", line); n = split(line, words, " ")
    for (i = 1; i <= n; i++) for (k in kinds) s[k] += w[words[i] SUBSEP k]
    best = 0; who = "unknown"; tie = 0
    for (k in kinds) { if (s[k] > best) { best = s[k]; who = k; tie = 0 } else if (s[k] == best && best > 0) tie = 1 }
    print (tie ? "unknown" : who) }' "$1" -
}
mkdir -p models
echo "run;min;right" > models/registry.csv
keep() {
  local min=$1 n name dir right
  n=$(find models -maxdepth 1 -name 'run-*' | wc -l)
  name=$(printf 'run-%02d' $((n + 1)))
  dir=models/$name
  mkdir "$dir" || return 1
  echo "min=$min" > "$dir/settings.txt"
  smalllearn "$min" < train.csv > "$dir/model.txt"
  echo "trained on $(wc -l < train.csv) titles, kept $(wc -l < "$dir/model.txt") word lines" > "$dir/train.log"
  right=$(cut -d';' -f1 valid.csv | smallai "$dir/model.txt" | paste <(cut -d';' -f2 valid.csv) - | awk -F'\t' '$1 == $2' | wc -l)
  echo "right $right of $(wc -l < valid.csv)" > "$dir/result.txt"
  (cd "$dir" && sha256sum model.txt > model.sha256)
  echo "$name;$min;$right" >> models/registry.csv
}
keep 2
keep 1
keep 3
best=$(tail -n +2 models/registry.csv | sort -t';' -k3,3nr -k1,1 | head -n 1 | cut -d';' -f1)
ln -sfn "$best" models/current
echo "best run: $(readlink models/current)"
cat models/current/settings.txt models/current/result.txt
(cd models/current && sha256sum -c model.sha256)
cat models/registry.csv
