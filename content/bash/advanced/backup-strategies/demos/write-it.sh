#!/bin/bash
touch -d '2026-06-06 12:00' logs/*.log
touch -d '2026-06-07 02:00' stamp
touch -d '2026-06-08 09:00' logs/door.log
find logs -type f -newer stamp | sort
