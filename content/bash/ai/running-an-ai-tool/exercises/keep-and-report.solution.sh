#!/bin/bash
# The tool is installed by these lines. Leave them as they are.
cat > smallai <<'TOOL'
#!/bin/bash
# smallai: a small stand-in for an AI tool. It learns which words belong to which label.
usage() {
  echo "usage: smallai train   --data FILE --out MODEL"
  echo "       smallai predict --model MODEL [--input FILE] [--scores]"
  echo "       smallai test    --model MODEL --data FILE"
}
die() { echo "smallai: $*" >&2; exit 2; }
case ${1:-} in
  train|predict|test) cmd=$1; shift ;;
  -h|--help) usage; exit 0 ;;
  --version) echo "smallai 1.0 (a stand-in for this course)"; exit 0 ;;
  *) usage; exit 2 ;;
esac
data=""; model=""; out=""; input=-; scores=no
while [[ $# -gt 0 ]]; do
  case $1 in
    -d|--data) data=${2:-}; shift ;;
    -m|--model) model=${2:-}; shift ;;
    -o|--out) out=${2:-}; shift ;;
    -i|--input) input=${2:-}; shift ;;
    --scores) scores=yes ;;
    *) die "unknown option '$1'" ;;
  esac
  shift
done
if [[ $cmd == train ]]; then
  [[ -r $data && -n $out ]] || die "train needs --data FILE and --out MODEL"
  awk -F';' '{ n = split(tolower($2), w, " "); for (i = 1; i <= n; i++) c[w[i] " " $1]++ }
    END { for (k in c) print k, c[k] }' "$data" | sort > "$out"
  echo "learned $(wc -l < "$out") word-label pairs from $(wc -l < "$data") lines"
  exit 0
fi
[[ -r $model ]] || die "cannot read the model '$model'"
[[ $cmd == test ]] && input=$data
[[ $input == - || -r $input ]] || die "cannot read the input '$input'"
awk -F';' -v mode="$cmd" -v scores="$scores" '
  FILENAME == ARGV[1] { split($0, m, " "); tot[m[1]] += m[3]; n[m[1] " " m[2]] = m[3]; lab[m[2]] = 1; next }
  { text = $0; label = ""
    if (mode == "test") { label = $1; text = substr($0, length($1) + 2) }
    k = split(tolower(text), w, " "); delete s
    for (i = 1; i <= k; i++) if (w[i] in tot) for (l in lab) s[l] += n[w[i] " " l] / tot[w[i]]
    best = "unknown"; top = 0; sum = 0
    for (l in lab) { v = int(s[l] * 1000 + 0.5); sum += v
      if (v > top || (v == top && v > 0 && l < best)) { top = v; best = l } }
    if (mode == "predict" && scores == "yes") printf "%s;%.2f;%s\n", best, (sum ? top / sum : 0), text
    else if (mode == "predict") print best ";" text
    else { total++; if (best == label) right++; else print "wrong: " text " (said " best ", right " label ")" } }
  END { if (mode == "test") printf "right %d of %d\naccuracy %.2f\n", right, total, (total ? right / total : 0) }
' "$model" "$input"
TOOL
chmod +x smallai
awk -F';' 'NR > 1 { print $3 ";" $2 }' loans.csv | sort -u > books.csv
./smallai train --data books.csv --out titles.model > /dev/null

# Your part: the first input line is the name of a model file. The other lines are titles.
# Label the titles with that model: answers into answers.txt, messages into errors.txt.
# Then print:   status: S      (the status of the tool)
#               answers: N     (the number of lines in answers.txt)
#               message: M     (only if errors.txt is not empty: its text)
read -r model
./smallai predict --model "$model" > answers.txt 2> errors.txt
status=$?
echo "status: $status"
echo "answers: $(wc -l < answers.txt)"
if [[ -s errors.txt ]]; then
  echo "message: $(cat errors.txt)"
fi
