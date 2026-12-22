#!/bin/bash
late_fee() { echo $(( ($1 - 14) * 5 )); }
echo "Fee for 30 days: $(late_fee 30)"
echo "Fee for 3 days: $(late_fee 3)"
