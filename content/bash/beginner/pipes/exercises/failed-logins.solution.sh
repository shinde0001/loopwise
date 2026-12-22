#!/bin/bash
grep ' ERROR login ' | cut -d ' ' -f 4 | sort -u
