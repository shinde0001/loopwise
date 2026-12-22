#!/bin/bash
# One member name per line arrives. Print one card line for each.
tr '\n' '\0' | xargs -0 -r -n 1 echo 'card:'
