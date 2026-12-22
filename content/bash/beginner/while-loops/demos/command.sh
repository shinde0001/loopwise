mkdir queue
touch queue/job-1 queue/job-2 queue/job-3
n=1
while rm "queue/job-$n" 2> /dev/null; do
    echo "Handled job $n"
    n=$((n + 1))
done
echo "No job $n: the queue is empty"
