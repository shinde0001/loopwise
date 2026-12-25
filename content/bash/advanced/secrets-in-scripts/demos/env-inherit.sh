#!/bin/bash
plain_secret="only here"
export SHARED_SECRET="every child sees me"
echo "the script itself sees: [$plain_secret]"
bash -c 'echo "child sees plain: [$plain_secret]"; echo "child sees exported: [$SHARED_SECRET]"'
