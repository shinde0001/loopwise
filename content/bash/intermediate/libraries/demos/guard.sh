cat > lib.sh <<'END'
if [[ -n ${LIB_LOADED:-} ]]; then return 0; fi
LIB_LOADED=1
echo "library loading"
say() { echo "[library] $1"; }
END
source ./lib.sh
source ./lib.sh
say "ready"
