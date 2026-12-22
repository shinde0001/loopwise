# The settings file arrives on standard input
cat > library.conf

branch=Harbour
days=14
while IFS='=' read -r key value; do
  case $key in
    ''|'#'*) ;;
    branch) branch=$value ;;
    days)
      if [[ $value =~ ^[0-9]+$ ]]; then
        days=$value
      else
        echo "bad days: $value"
      fi ;;
    *) echo "unknown: $key" ;;
  esac
done < library.conf
echo "$branch $days"
