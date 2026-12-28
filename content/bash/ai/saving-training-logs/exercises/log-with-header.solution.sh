#!/bin/bash
# The stand-in for the training program. Leave this part as it is.
cat > smalltrain.sh <<'END'
#!/bin/bash
[[ $1 =~ ^[0-9]+$ ]] || { echo "smalltrain: the number of epochs must be a whole number" >&2; exit 2; }
awk -v r="$2" 'BEGIN { exit !(r >= 0.2) }' && echo "warning: the rate $2 is high, the loss may grow" >&2
awk -v n="$1" -v rate="$2" 'BEGIN { for (e = 1; e <= n; e++) { l = 0; gw = 0; gb = 0
  for (x = 1; x <= 4; x++) { m = w * x + b - (2 * x + 1); l += m * m; gw += m * x; gb += m }
  printf "epoch %d loss %.3f\n", e, l / 4; w -= rate / 2 * gw; b -= rate / 2 * gb } }'
END
# One line arrives on standard input: the number of epochs and the rate.
read -r epochs rate
mkdir -p ai-logs
# Write ai-logs/run-01.log: the settings, then what the job says, then the status.
{
  echo "settings: epochs=$epochs rate=$rate"
  bash smalltrain.sh "$epochs" "$rate" 2>&1
  echo "status: $?"
} > ai-logs/run-01.log
cat ai-logs/run-01.log
