#!/bin/bash
# cron starts a job with a very small environment: no key, and a short PATH.
mkdir -p tools
printf '#!/bin/bash\necho "smallai says hello"\n' > tools/smallai
chmod +x tools/smallai
cat > job.sh <<'END'
#!/bin/bash
echo "key: ${LIBRARY_AI_KEY:-missing}"
if command -v smallai > /dev/null; then echo "smallai: found"; else echo "smallai: NOT found"; fi
END
export LIBRARY_AI_KEY=demo-key-1234
export PATH="$PWD/tools:$PATH"
echo "--- in my terminal"
bash job.sh
echo "--- the way cron starts it (empty environment, short PATH)"
env -i PATH=/usr/bin:/bin bash job.sh
