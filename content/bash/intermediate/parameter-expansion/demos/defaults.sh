#!/bin/bash
branch=""
echo "Branch: ${branch:-not given}"
echo "Still empty: [$branch]"
branch="Hill"
echo "Branch: ${branch:-not given}"
