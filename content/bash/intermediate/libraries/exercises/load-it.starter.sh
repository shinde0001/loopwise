cat > lib.sh <<'END'
shout() { echo "${1^^}!"; }
END

read -r word
# Load lib.sh, then call shout with the word
