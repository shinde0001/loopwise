cat > show.sh <<'END'
echo "LIB_DAYS is [${LIB_DAYS-}]"
END
LIB_DAYS=30
bash show.sh
export LIB_DAYS
bash show.sh
unset LIB_DAYS
LIB_DAYS=7 bash show.sh
echo "after: [${LIB_DAYS-}]"
