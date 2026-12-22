cat > library.conf <<'END'
branch=Hill Road
days=21
echo "this line was run as a command"
END
source ./library.conf
echo "branch is [${branch-}]"
