#!/bin/bash
# Which of these tools does this computer have?
for tool in bash awk sort llama-cli ollama; do
  if command -v "$tool" > /dev/null; then
    echo "$tool: found"
  else
    echo "$tool: missing"
  fi
done
