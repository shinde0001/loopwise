#!/bin/bash
# The job is a stand-in for a real training program. Leave this part as it is.
cat > smalltrain.sh <<'END'
#!/bin/bash
[[ $1 =~ ^[0-9]+$ ]] || { echo "smalltrain: the number of epochs must be a whole number" >&2; exit 2; }
sleep 0.1
awk -v n="$1" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
  for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
  printf "epoch %d loss %.3f\n", e, l / 4; w -= 0.01 * gw; b -= 0.01 * gb } }'
END
# Each line of the input is the number of epochs of one job. One log for each job: train-1.log, train-2.log ...
n=0
while read -r epochs; do
  n=$((n + 1))
  bash smalltrain.sh "$epochs" > "train-$n.log" 2>&1 &
done
wait
for (( i = 1; i <= n; i++ )); do
  echo "job $i: $(tail -n 1 "train-$i.log")"
done
