days=14
branch=Harbour
cat > library.conf <<'END'
days=21
branch="Hill"
END
source ./library.conf
echo "$branch: $days"
