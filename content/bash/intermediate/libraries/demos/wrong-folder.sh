mkdir -p tools
echo 'say() { echo "[library] $1"; }' > tools/lib.sh
cat > tools/fragile.sh <<'END'
source ./lib.sh
say "fragile"
END
cat > tools/firm.sh <<'END'
here=$(dirname "${BASH_SOURCE[0]}")
source "$here/lib.sh" || exit 1
say "firm"
END
cd tools || exit 1
bash fragile.sh
cd ..
echo "--- from the folder above"
bash tools/fragile.sh
bash tools/firm.sh
