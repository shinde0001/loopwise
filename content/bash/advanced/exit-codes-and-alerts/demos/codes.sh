#!/bin/bash
bash -c 'exit 0'
echo "exit 0 gives $?"
bash -c 'exit 3'
echo "exit 3 gives $?"
bash -c 'echo hello > /dev/null'
echo "a script without exit gives $?, the status of its last command"
no-such-tool 2> /dev/null
echo "a missing command gives $?"
