#!/bin/bash
job() { sleep "$2"; echo "$1 is ready"; }

job slow 0.3 &
job quick 0.1 &
wait
echo 'all done'
