#!/bin/bash
# The input is the log of one day. The branch is always the third field.
awk '{ print $3 }'
