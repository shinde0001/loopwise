#!/bin/bash
timeout 0.2 sleep 5
echo "timeout gave status $?"
timeout 2 sleep 0.1
echo "in time: status $?"
