#!/bin/bash
declare -A phone
phone[Amara]=201
phone[Luis]=305
phone['Mary Ann']=417
who='Mary Ann'
echo "Amara: ${phone[Amara]}"
echo "$who: ${phone[$who]}"
echo "Entries: ${#phone[@]}"
