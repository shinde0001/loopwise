#!/bin/bash
mkdir -p tools
printf '#!/bin/bash\necho "label printed"\n' > tools/print-label
chmod +x tools/print-label
echo 'print-label' > job.sh
echo 'By hand, with tools in PATH:'
PATH="$PWD/tools:$PATH" bash job.sh
echo 'The way cron runs it:'
env -i PATH=/usr/bin:/bin bash job.sh
