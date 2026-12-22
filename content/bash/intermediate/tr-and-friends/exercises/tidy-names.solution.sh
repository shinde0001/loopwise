#!/bin/bash
tr -d '\r' | tr 'A-Z' 'a-z' | tr -s ' ' | sort -u
