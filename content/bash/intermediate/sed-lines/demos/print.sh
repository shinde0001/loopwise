#!/bin/bash
echo "With -n:"
sed -n '2p' books/history.txt
echo "Without -n:"
sed '2p' books/history.txt
