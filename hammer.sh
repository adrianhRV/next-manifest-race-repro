#!/usr/bin/env bash
# Fires N parallel requests at each of 4 routes on a cold dev server,
# then probes each route serially to see whether it is stuck returning 500.
set -u
BASE="${BASE:-http://localhost:3100}"
N="${N:-20}"
ROUTES=(/legal/terms-of-use /methodology/review-methodology /page/health-check /sweepstake/contest-rules)

echo "== parallel burst: $N requests x ${#ROUTES[@]} routes =="
for route in "${ROUTES[@]}"; do
  for i in $(seq 1 "$N"); do
    curl -s -o /dev/null -w "%{http_code} $route\n" "$BASE$route" &
  done
done
wait
echo
echo "== serial probe after burst =="
sleep 2
for route in "${ROUTES[@]}"; do
  for i in 1 2; do
    code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE$route")
    echo "probe $i $route -> $code"
  done
done
