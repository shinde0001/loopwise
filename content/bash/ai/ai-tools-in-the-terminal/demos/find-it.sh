#!/bin/bash
# Where does a command come from? A tiny tool of our own, step by step.
printf '#!/bin/bash\necho "hello from smallai"\n' > smallai
echo "--- by its name only"
smallai
echo "status: $?"
echo "--- with ./ but without permission to run"
./smallai
echo "status: $?"
chmod +x smallai
echo "--- with ./ and permission"
./smallai
echo "status: $?"
echo "--- after adding this folder to PATH"
PATH="$PWD:$PATH"
command -v smallai
echo "--- a real AI tool is not installed here"
command -v llama-cli || echo "llama-cli: not found"
