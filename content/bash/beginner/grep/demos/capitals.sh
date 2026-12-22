#!/bin/bash
echo "With capital E:"
grep -c ERROR logs/access.log
echo "With small letters:"
grep -c error logs/access.log
echo "Small letters and -i:"
grep -c -i error logs/access.log
