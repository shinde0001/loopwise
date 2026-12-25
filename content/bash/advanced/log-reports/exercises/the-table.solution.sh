#!/bin/bash
# The input is the log of one day. The fields after the level may come in any order.
printf '%-8s %6s %6s\n' branch loans errors
awk 'function val(k,   i) {
       for (i = 1; i <= NF; i++) if (index($i, k "=") == 1) return substr($i, length(k) + 2)
       return ""
     }
     { b = val("branch"); seen[b] = 1 }
     val("event") == "loan" { loans[b]++; l++ }
     $2 == "ERROR" { errors[b]++; e++ }
     END {
       for (b in seen) printf "%-8s %6d %6d\n", b, loans[b], errors[b] | "sort"
       close("sort")
       printf "%-8s %6d %6d\n", "total", l, e
     }'
