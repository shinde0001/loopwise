#!/bin/bash
# A hang-up is what a job gets when its terminal window closes. Here we send it by hand.
sleep 5 &
pid=$!
sleep 0.2
kill -HUP "$pid"
{ wait "$pid"; } 2>/dev/null
echo "plain job after the hang-up: status $?"
nohup sleep 0.6 > /dev/null 2>&1 &
pid=$!
sleep 0.2
kill -HUP "$pid"
{ wait "$pid"; } 2>/dev/null
echo "nohup job after the hang-up: status $?"
