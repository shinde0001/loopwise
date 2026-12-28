#!/bin/bash
# Start a training job in the background, stay free, and read the log when it is done.
cat > smalltrain.sh <<'END'
#!/bin/bash
sleep 0.2
awk -v n="$1" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
  for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
  printf "epoch %d loss %.3f\n", e, l / 4; w -= 0.01 * gw; b -= 0.01 * gb } }'
END
bash smalltrain.sh 5 > train.log 2>&1 &
echo "job started, log lines so far: $(wc -l < train.log)"
wait
echo "job finished, log lines: $(wc -l < train.log)"
tail -n 2 train.log
