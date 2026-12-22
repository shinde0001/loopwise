#!/bin/bash
# The names on today's list arrive on standard input, in any order.
# Print the names of members.txt that are not on it.

sort > today.txt
comm members.txt today.txt
