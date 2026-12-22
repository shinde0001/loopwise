cat > library.conf <<'END'
# settings of the Hill branch
branch=Hill Road

days=21
colour=green
note=$(echo "not run")
END
while IFS='=' read -r key value; do
  case $key in
    ''|'#'*) ;;
    branch) branch=$value ;;
    days) days=$value ;;
    *) echo "unknown setting: $key" >&2 ;;
  esac
done < library.conf
echo "$branch, $days days"
