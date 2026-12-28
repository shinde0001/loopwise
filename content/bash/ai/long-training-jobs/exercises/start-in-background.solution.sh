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
# Start a job with 4 epochs. Its screen text goes into train.log.
bash smalltrain.sh 4 > train.log 2>&1 &
echo "started: the log has $(wc -l < train.log) lines"
wait
echo "finished: the log has $(wc -l < train.log) lines"
tail -n 1 train.log
