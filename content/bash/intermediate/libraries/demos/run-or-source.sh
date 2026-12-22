cat > set-branch.sh <<'END'
branch=Hill
END
branch=Harbour
bash set-branch.sh
echo "after bash: $branch"
source ./set-branch.sh
echo "after source: $branch"
. ./set-branch.sh
