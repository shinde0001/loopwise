#!/bin/bash
echo "sky science 2;water science 2;night science 1;star science 2;bridges history 2;war history 2;empire history 2;king history 1;blue novel 2;love novel 2;night novel 1;garden novel 1" | tr ';' '\n' > model.txt
echo "The Night Sky;science|Water Cycles;science|Blue Hour;novel|Ten Bridges;history|The King of Water;history|A Garden at Night;novel|Star Maps;science|Empire of Love;history|Letters of Love;novel|The War Years;history|Quiet Mountains;novel|Deep Water;science" | tr '|' '\n' > test.csv
smallai() {
  awk 'NR == FNR { w[$1 SUBSEP $2] += $3; kinds[$2] = 1; next }
  { delete s; line = tolower($0); gsub(/[^a-z ]/, " ", line); n = split(line, words, " ")
    for (i = 1; i <= n; i++) for (k in kinds) s[k] += w[words[i] SUBSEP k]
    best = 0; who = "unknown"; tie = 0
    for (k in kinds) { if (s[k] > best) { best = s[k]; who = k; tie = 0 } else if (s[k] == best && best > 0) tie = 1 }
    print (tie ? "unknown" : who) }' "$1" -
}
# A model made from the test titles themselves. Every word gets the subject of the title it stands in.
awk -F';' '{ n = split(tolower($1), w, " "); for (i = 1; i <= n; i++) print w[i], $2, 1 }' test.csv > leak-model.txt
cut -d';' -f2 test.csv > right.txt
cut -d';' -f1 test.csv | smallai leak-model.txt > guess.txt
echo "on the titles it was made from: $(paste right.txt guess.txt | awk -F'\t' '$1 == $2' | wc -l) of 12 right"
# Four titles that no model has seen.
echo "The Ocean Floor;science|A King in Love;novel|Roman Bridges;history|Mountains of the Moon;science" | tr '|' '\n' > new.csv
cut -d';' -f2 new.csv > right.txt
for model in model.txt leak-model.txt; do
  cut -d';' -f1 new.csv | smallai "$model" > guess.txt
  echo "$model on new titles: $(paste right.txt guess.txt | awk -F'\t' '$1 == $2' | wc -l) of 4 right"
done
