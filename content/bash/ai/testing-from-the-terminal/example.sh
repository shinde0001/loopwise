#!/bin/bash
# Test the book sorter: count how often its answers are right.
# model.txt: a word, a subject and a weight on each line. It was made from other titles, not from the test file.
echo "sky science 2;water science 2;night science 1;star science 2;bridges history 2;war history 2;empire history 2;king history 1;blue novel 2;love novel 2;night novel 1;garden novel 1" | tr ';' '\n' > model.txt
# test.csv: a title and the right subject, separated by a semicolon. "|" only separates the lines here.
# smallai is a STAND-IN for a real sorter. It adds up the weights of the words of a title, and says the subject with the biggest sum.
echo "The Night Sky;science|Water Cycles;science|Blue Hour;novel|Ten Bridges;history|The King of Water;history|A Garden at Night;novel|Star Maps;science|Empire of Love;history|Letters of Love;novel|The War Years;history|Quiet Mountains;novel|Deep Water;science" | tr '|' '\n' > test.csv
smallai() {
  awk 'NR == FNR { w[$1 SUBSEP $2] += $3; kinds[$2] = 1; next }
  { delete s; line = tolower($0); gsub(/[^a-z ]/, " ", line); n = split(line, words, " ")
    for (i = 1; i <= n; i++) for (k in kinds) s[k] += w[words[i] SUBSEP k]
    best = 0; who = "unknown"; tie = 0
    for (k in kinds) { if (s[k] > best) { best = s[k]; who = k; tie = 0 } else if (s[k] == best && best > 0) tie = 1 }
    print (tie ? "unknown" : who) }' "$1" -
}
cut -d';' -f2 test.csv > right.txt
cut -d';' -f1 test.csv | smallai model.txt > guess.txt
right=$(paste right.txt guess.txt | awk -F'\t' '$1 == $2' | wc -l)
total=$(wc -l < test.csv)
echo "right: $right of $total"
echo "accuracy: $(( 100 * right / total )) percent"
