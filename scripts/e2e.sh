#!/bin/bash
# All browser tests: one build, then independent parts side by side, each with its own server and database.
# E2E_JOBS sets how many run at the same time (each needs about 700 MB of memory).
cd "$(dirname "$0")/.." || exit 1
unset NODE_TLS_REJECT_UNAUTHORIZED
export E2E_BUILT=1
# E2E_ONLY="3300 3314" repeats only these parts, with the last build.
out=test-results/parts; mkdir -p "$out"
[ -n "$E2E_ONLY" ] || npx next build > "$out/build.log" 2>&1 || { tail -30 "$out/build.log"; exit 1; }
run() { # port, part, robot, name of the tests
  E2E_PORT=$1 E2E_PART=$2 E2E_ROBOT=$3 npx playwright test ${5:+$5} "$4" > "$OUT/$1.log" 2>&1
  code=$?; echo "$([ $code = 0 ] && echo ok || echo FAILED)  $OUT/$1.log  $4 $2"; return $code
}
export -f run; export OUT=$out
port=3300
{
  echo "$((port)) 1/1 '' 'a student can go|every .* lesson fits' --grep-invert"
  for level in beginner intermediate advanced "python beginner" "bash beginner" "cpp beginner" "python intermediate" "bash intermediate" "cpp intermediate" "cpp advanced" "python advanced" "bash advanced" "rust beginner" "rust intermediate" "rust advanced" ai "python ai" "cpp ai" "python deep" "bash ai" "rust ai"; do for n in 1 2 3; do
    port=$((port + 2)); echo "$port $n/3 1 'a student can go through every $level' -g"
    port=$((port + 2)); echo "$port $n/3 1 'every $level lesson fits' -g"
  done; done
} | { [ -n "$E2E_ONLY" ] && grep -E "^(${E2E_ONLY// /|}) " || cat; } | xargs -P "${E2E_JOBS:-3}" -d '\n' -I{} bash -c 'run {}'
