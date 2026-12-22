#!/bin/bash
days=(Monday Tuesday Wednesday)
echo "${days[0]}"
echo "${days[2]}"
echo "${days[-1]}"
echo "How many: ${#days[@]}"
echo "Letters in the first: ${#days[0]}"
echo "Without brackets: $days"
