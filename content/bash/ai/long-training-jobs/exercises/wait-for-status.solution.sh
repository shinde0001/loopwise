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
# The number of epochs arrives on standard input.
read -r epochs
bash smalltrain.sh "$epochs" > train.log 2>&1 &
pid=$!
wait "$pid"
status=$?
if (( status == 0 )); then
  echo "job ok: $epochs epochs"
  tail -n 1 train.log
else
  echo "job failed with status $status"
  cat train.log
fi
