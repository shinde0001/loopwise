#!/bin/bash
grep -n Thursday logs/backup.log
grep -c failed logs/backup.log
