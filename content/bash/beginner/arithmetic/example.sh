#!/bin/bash
# Fine for a late book: 10 cents for every day over 21.
days=44
limit=21
over=$((days - limit))
fine=$((over * 10))
echo "Days over: $over"
echo "Fine: $fine cents"
echo "Whole weeks over: $((over / 7)), and $((over % 7)) days"
