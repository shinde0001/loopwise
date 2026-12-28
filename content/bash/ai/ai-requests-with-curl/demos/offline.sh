#!/bin/bash
# The real curl, on a computer without internet. The address is a pretend one from the examples.
curl -sS --max-time 3 https://api.example.com/v1/sort -d '{"title": "Ten Bridges"}'
echo "curl ended with status $?"
curl -s --max-time 3 -o /dev/null -w 'http code: %{http_code}\n' https://api.example.com/v1/sort
