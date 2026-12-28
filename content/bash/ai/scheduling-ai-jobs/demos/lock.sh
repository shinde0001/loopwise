#!/bin/bash
# flock -n takes a lock file, or gives up at once. A second run does not start while the first one is going.
cat > job.sh <<'END'
#!/bin/bash
sleep 0.4
echo "the job ran"
END
flock -n lock.file bash job.sh &
sleep 0.1
if flock -n lock.file bash job.sh; then
  echo "second run: it ran"
else
  echo "second run: skipped, the first one is still going"
fi
wait
echo "after the first one is done:"
flock -n lock.file bash job.sh
