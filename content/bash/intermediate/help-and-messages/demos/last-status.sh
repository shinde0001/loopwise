cat > quiet.sh <<'END'
verbose=0
echo "all done"
(( verbose )) && echo "details"
END
bash quiet.sh
echo "status: $?"
