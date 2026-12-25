#!/bin/bash
# Somebody left a fake grep, and a PATH that finds it first. Leave these lines as they are.
mkdir -p bin
printf '#!/bin/bash\necho "fake grep ran"\n' > bin/grep
chmod +x bin/grep
PATH="$PWD/bin:$PATH"

# Your part starts here.
PATH=/usr/bin:/bin
echo "using $(command -v grep)"
printf '%s\n' 'hill Dune' 'park Emma' 'hill Emma' > loans.txt
echo "hill: $(grep -c '^hill ' loans.txt) loans"
