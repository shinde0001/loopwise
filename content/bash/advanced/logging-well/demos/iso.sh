#!/bin/bash
NOW='2026-06-04 03:12:07'
date -u -d "$NOW" +%Y-%m-%dT%H:%M:%SZ
# Lines that start with such a time sort in the order of time.
printf '%s\n' '2026-06-10T01:00:00Z ten' '2026-06-09T23:59:00Z nine' '2026-06-04T03:12:07Z four' | sort
