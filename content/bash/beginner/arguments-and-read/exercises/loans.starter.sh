#!/bin/bash
member="Amara"
echo "$member has $(grep -c "$member;" loans.csv) loans."
