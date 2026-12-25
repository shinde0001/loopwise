#!/bin/bash
# Used space in kB on two mornings, a week apart, and the size of the disk.
size=41152736
monday=34567500
sunday=39093000
per_day=$(( (sunday - monday) / 6 ))
echo "growth: $per_day kB a day"
echo "full in about $(( (size - sunday) / per_day )) days"
