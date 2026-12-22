cat > lib.sh <<'END'
say() { echo "[library] $1"; }
END
cat > morning.sh <<'END'
source ./lib.sh
say "morning report"
END
cat > evening.sh <<'END'
source ./lib.sh
say "evening report"
END
bash morning.sh
bash evening.sh
