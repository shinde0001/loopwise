#!/bin/bash
cat > smalltrain.sh <<'END'
#!/bin/bash
sleep 0.2
awk -v n="$1" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
  for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
  printf "epoch %d loss %.3f\n", e, l / 4; w -= 0.01 * gw; b -= 0.01 * gb } }'
END
bash smalltrain.sh 3 > train.log 2>&1 &
echo "the job runs, and I am free: I can already count the books"
wc -l < books/novels.txt
wait
echo "the job is done; here is its log:"
cat train.log
