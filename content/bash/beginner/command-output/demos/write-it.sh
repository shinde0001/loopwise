#!/bin/bash
novels="$(grep -c novel loans.csv)"
echo "Novels on loan: $novels"
