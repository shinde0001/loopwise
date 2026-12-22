cat > lib.sh <<'END'
shout() { echo "${1^^}!"; }
END

read -r word
source ./lib.sh
shout "$word"
