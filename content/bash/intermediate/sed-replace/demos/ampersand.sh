#!/bin/bash
sed 's/^.*$/"&"/' books/history.txt
sed -E 's/[0-9]+/<&>/' old/report-2023.txt
