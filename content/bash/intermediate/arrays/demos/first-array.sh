#!/bin/bash
callers=('Mary Ann' 'Luis')
for name in "${callers[@]}"; do
    echo "Call: $name"
done
