cat > morning.sh <<'END'
say() { echo "[library] $1"; }
say "morning report"
END
cat > evening.sh <<'END'
say() { echo "[libary] $1"; }
say "evening report"
END
bash morning.sh
bash evening.sh
