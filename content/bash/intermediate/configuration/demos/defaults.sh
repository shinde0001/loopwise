empty=""
echo "A: ${empty:-fallback}"
echo "B: ${empty-fallback}"
echo "C: ${missing-fallback}"
