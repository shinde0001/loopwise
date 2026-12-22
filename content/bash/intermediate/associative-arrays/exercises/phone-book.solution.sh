#!/bin/bash
# Each line of the input is a name. Print the phone number, or "unknown".
declare -A phone
phone[Amara]=201
phone[Luis]=305
phone['Mary Ann']=417

while IFS= read -r who; do
    echo "$who: ${phone[$who]:-unknown}"
done
