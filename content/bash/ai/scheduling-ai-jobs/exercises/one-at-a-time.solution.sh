#!/bin/bash
# The job takes a little time. Cron starts it a second time before the first run is done.
cat > job.sh <<'END'
#!/bin/bash
sleep 0.3
echo "job ran"
END
# Start the first run in the background.
flock -n lock.file bash job.sh &
sleep 0.1
# Start the second run. It must not run while the first one is going: print "skipped: another run is going" instead.
flock -n lock.file bash job.sh || echo "skipped: another run is going"
wait
