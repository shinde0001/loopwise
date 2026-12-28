#!/bin/bash
# The key comes from the environment. A pretend key is used here.
check_key() {
  if [[ -z ${LIBRARY_AI_KEY:-} ]]; then
    echo "stop: LIBRARY_AI_KEY is not set"
    return 1
  fi
  echo "key found: ${LIBRARY_AI_KEY:0:4}...${LIBRARY_AI_KEY: -2}"
}
unset LIBRARY_AI_KEY
check_key
echo "status: $?"
export LIBRARY_AI_KEY=demo-key-1234
check_key
echo "status: $?"
