fee() {
  local days="$1"
  if [[ $days -le 14 ]]; then
    echo 0
  else
    echo $(( (days - 14) * 20 ))
  fi
}
read -r days
cents=$(fee "$days")
echo "Fee: $cents cents"
