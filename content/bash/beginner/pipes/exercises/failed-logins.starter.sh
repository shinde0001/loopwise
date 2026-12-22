#!/bin/bash
# Log lines arrive on standard input: time state what detail
# Print each name that failed to log in, once, sorted.

grep 'ERROR login'
