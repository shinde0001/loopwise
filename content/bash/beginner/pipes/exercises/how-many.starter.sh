#!/bin/bash
# How many lines of logs/access.log say ERROR?
# Build a pipe: grep, then wc -l.
grep ERROR logs/access.log
