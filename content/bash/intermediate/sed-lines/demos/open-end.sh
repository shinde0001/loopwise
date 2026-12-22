#!/bin/bash
sed '/^Wednesday/,/^Sunday/d' logs/backup.log
