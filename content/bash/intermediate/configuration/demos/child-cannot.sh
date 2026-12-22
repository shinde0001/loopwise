cat > change.sh <<'END'
LIB_DAYS=99
echo "inside: $LIB_DAYS"
END
export LIB_DAYS=14
bash change.sh
echo "outside: $LIB_DAYS"
